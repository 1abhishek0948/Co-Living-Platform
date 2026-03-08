import type {
  CompatibilityBreakdown,
  CompatibilityResult,
  LifestyleProfile,
  MatchCandidate,
  OccupantSnapshot,
  SocialPreference
} from "./domain";

export const MATCH_WEIGHTS = {
  budget: 0.25,
  timing: 0.2,
  location: 0.1,
  lifestyle: 0.35,
  household: 0.1
} as const;

const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));

const scoreDistance = (a: number, b: number, range = 5) => clamp(1 - Math.abs(a - b) / range);

const scoreBudget = (monthlyRent: number, min: number, max: number) => {
  if (monthlyRent < min) {
    return clamp(1 - (min - monthlyRent) / Math.max(min, 1));
  }

  if (monthlyRent > max) {
    return clamp(1 - (monthlyRent - max) / Math.max(max, 1));
  }

  return 1;
};

const daysBetween = (a: string, b: string) =>
  Math.abs((new Date(a).getTime() - new Date(b).getTime()) / (1000 * 60 * 60 * 24));

const scoreTiming = (availableFrom: string, windowStart: string, windowEnd: string) => {
  const availableDate = new Date(availableFrom).getTime();
  const start = new Date(windowStart).getTime();
  const end = new Date(windowEnd).getTime();

  if (availableDate >= start && availableDate <= end) {
    return 1;
  }

  const nearest = availableDate < start ? windowStart : windowEnd;
  return clamp(1 - daysBetween(availableFrom, nearest) / 45);
};

const scoreLifestyleDimension = (
  seekerValue: number,
  targetValue: number,
  actualValue: number
) => (scoreDistance(seekerValue, actualValue) + scoreDistance(targetValue, actualValue)) / 2;

const socialPreferenceTarget = (value: SocialPreference) => {
  switch (value) {
    case "PRIVATE":
      return 1;
    case "BALANCED":
      return 3;
    case "SOCIAL":
      return 5;
  }
};

const smokingCompatible = (seeker: LifestyleProfile, occupant: LifestyleProfile) => {
  if (seeker.smoking === "YES" && occupant.smoking === "NO") {
    return 0;
  }

  if (seeker.smoking === "NO" && occupant.smoking === "YES") {
    return 0;
  }

  return 1;
};

const petsCompatible = (seeker: LifestyleProfile, occupant: LifestyleProfile) => {
  if (seeker.pets === "NO_PETS" && occupant.pets !== "NO_PETS") {
    return 0.5;
  }

  if (occupant.pets === "NO_PETS" && seeker.pets !== "NO_PETS") {
    return 0.5;
  }

  return 1;
};

const pairLifestyleScore = (
  candidate: MatchCandidate,
  occupant: OccupantSnapshot
) => {
  const { seeker } = candidate;
  const occupantLifestyle = occupant.lifestyle;
  const targetSocial = socialPreferenceTarget(seeker.preferences.preferredSocialStyle);

  const vector = [
    scoreLifestyleDimension(
      seeker.lifestyle.cleanliness,
      seeker.preferences.preferredCleanliness,
      occupantLifestyle.cleanliness
    ),
    scoreLifestyleDimension(
      seeker.lifestyle.noiseTolerance,
      seeker.preferences.preferredNoise,
      occupantLifestyle.noiseTolerance
    ),
    scoreLifestyleDimension(
      seeker.lifestyle.guestFrequency,
      seeker.preferences.preferredGuestFrequency,
      occupantLifestyle.guestFrequency
    ),
    scoreLifestyleDimension(
      seeker.lifestyle.sociability,
      targetSocial,
      occupantLifestyle.sociability
    ),
    scoreDistance(seeker.lifestyle.sleepSchedule, occupantLifestyle.sleepSchedule),
    scoreDistance(seeker.lifestyle.workFromHomeDays, occupantLifestyle.workFromHomeDays, 7),
    smokingCompatible(seeker.lifestyle, occupantLifestyle),
    petsCompatible(seeker.lifestyle, occupantLifestyle)
  ];

  return vector.reduce((sum, value) => sum + value, 0) / vector.length;
};

const scoreHousehold = (candidate: MatchCandidate) => {
  const occupants = candidate.listing.currentOccupants;
  if (!occupants.length) {
    return 0.8;
  }

  const pairScores = occupants.map((occupant) => pairLifestyleScore(candidate, occupant));
  const mean = pairScores.reduce((sum, score) => sum + score, 0) / pairScores.length;
  const variance =
    pairScores.reduce((sum, score) => sum + (score - mean) ** 2, 0) / pairScores.length;

  return clamp(mean - variance);
};

const scoreLifestyle = (candidate: MatchCandidate) => {
  if (!candidate.listing.currentOccupants.length) {
    return 0.75;
  }

  return scoreHousehold(candidate);
};

const scoreLocation = (candidate: MatchCandidate) => {
  const areas = candidate.intent.preferredAreas.map((value) => value.toLowerCase());
  if (!areas.length) {
    return 0.8;
  }

  return areas.includes(candidate.listing.area.toLowerCase()) ? 1 : 0.55;
};

const confidenceForCandidate = (candidate: MatchCandidate) => {
  const completenessVector = [
    candidate.seeker.bio.length > 40 ? 1 : 0.4,
    candidate.intent.preferredAreas.length ? 1 : 0.4,
    candidate.listing.currentOccupants.length ? 1 : 0.7,
    candidate.seeker.verification.level === "KYC_VERIFIED" ? 1 : 0.6,
    candidate.listing.ownerVerificationLevel === "KYC_VERIFIED" ? 1 : 0.6
  ];

  return clamp(
    completenessVector.reduce((sum, value) => sum + value, 0) / completenessVector.length
  );
};

const evaluateBlockers = (candidate: MatchCandidate) => {
  const blockers: string[] = [];
  const listing = candidate.listing;
  const seeker = candidate.seeker;
  const intent = candidate.intent;

  if (listing.monthlyRent > intent.budget.max * 1.15) {
    blockers.push("Rent exceeds budget ceiling by more than 15%.");
  }

  if (listing.vacantSlots <= 0) {
    blockers.push("No vacant slots are currently available.");
  }

  if (seeker.verification.level === "UNVERIFIED" && listing.requiredVerificationLevel !== "UNVERIFIED") {
    blockers.push("Listing requires a verified profile before applying.");
  }

  if (!listing.houseRules.smokingAllowed && seeker.lifestyle.smoking === "YES") {
    blockers.push("Listing does not allow indoor smokers.");
  }

  if (!listing.houseRules.petsAllowed && seeker.lifestyle.pets !== "NO_PETS") {
    blockers.push("Listing does not allow pets.");
  }

  if (intent.stayLengthMonths < listing.minStayMonths) {
    blockers.push("Desired stay length is shorter than the listing minimum.");
  }

  if (listing.maxStayMonths && intent.stayLengthMonths > listing.maxStayMonths) {
    blockers.push("Desired stay length exceeds the listing maximum.");
  }

  return blockers;
};

export const calculateCompatibility = (candidate: MatchCandidate): CompatibilityResult => {
  const breakdown: CompatibilityBreakdown = {
    budget: scoreBudget(
      candidate.listing.monthlyRent,
      candidate.intent.budget.min,
      candidate.intent.budget.max
    ),
    timing: scoreTiming(
      candidate.listing.availableFrom,
      candidate.intent.moveInWindowStart,
      candidate.intent.moveInWindowEnd
    ),
    location: scoreLocation(candidate),
    lifestyle: scoreLifestyle(candidate),
    household: scoreHousehold(candidate)
  };

  const blockers = evaluateBlockers(candidate);

  const weightedScore =
    breakdown.budget * MATCH_WEIGHTS.budget +
    breakdown.timing * MATCH_WEIGHTS.timing +
    breakdown.location * MATCH_WEIGHTS.location +
    breakdown.lifestyle * MATCH_WEIGHTS.lifestyle +
    breakdown.household * MATCH_WEIGHTS.household;

  const reasons = [
    breakdown.budget > 0.8 ? "Fits the declared budget range." : "Budget is slightly stretched.",
    breakdown.timing > 0.8 ? "Move-in timing aligns well." : "Availability is near, but outside, the ideal window.",
    breakdown.household > 0.75
      ? "Current household habits are compatible."
      : "Some occupant habits may require discussion."
  ];

  return {
    score: Math.round(weightedScore * 100),
    confidence: Number(confidenceForCandidate(candidate).toFixed(2)),
    breakdown,
    blockers,
    reasons
  };
};
