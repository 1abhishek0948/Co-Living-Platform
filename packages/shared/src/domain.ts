export type UserRole = "SEEKER" | "OWNER" | "ADMIN";
export type VerificationLevel = "UNVERIFIED" | "BASIC" | "KYC_PENDING" | "KYC_VERIFIED" | "MANUAL_REVIEW";
export type ListingType = "ROOM" | "BED" | "APARTMENT";
export type ListingStatus = "DRAFT" | "PUBLISHED" | "PAUSED" | "ARCHIVED";
export type ApplicationStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "SHORTLISTED"
  | "APPROVED"
  | "REJECTED"
  | "WITHDRAWN";
export type SmokingPreference = "NO" | "OUTDOOR_ONLY" | "YES";
export type PetsPreference = "NO_PETS" | "CATS_OK" | "DOGS_OK" | "ALL_OK";
export type SocialPreference = "PRIVATE" | "BALANCED" | "SOCIAL";

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface MoneyRange {
  min: number;
  max: number;
  currency: string;
}

export interface LifestyleProfile {
  cleanliness: number;
  noiseTolerance: number;
  guestFrequency: number;
  sociability: number;
  cookingFrequency: number;
  sleepSchedule: number;
  workFromHomeDays: number;
  smoking: SmokingPreference;
  pets: PetsPreference;
}

export interface RoommatePreferences {
  preferredNoise: number;
  preferredCleanliness: number;
  preferredGuestFrequency: number;
  preferredSocialStyle: SocialPreference;
  dealBreakers: string[];
  maxRoommates: number;
  genderPreference?: "ANY" | "MALE" | "FEMALE" | "NON_BINARY";
}

export interface VerificationSummary {
  level: VerificationLevel;
  emailVerified: boolean;
  phoneVerified: boolean;
  idVerifiedAt?: string;
  provider?: "PERSONA" | "ONFIDO";
  riskScore?: number;
}

export interface UserSummary {
  id: string;
  email: string;
  fullName: string;
  age: number;
  role: UserRole;
  bio: string;
  occupation: string;
  city: string;
  avatarUrl?: string;
  verification: VerificationSummary;
  lifestyle: LifestyleProfile;
  preferences: RoommatePreferences;
}

export interface AuthSession {
  token: string;
  user: UserSummary;
  intent?: MoveInIntent;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterAccountInput {
  fullName: string;
  email: string;
  password: string;
  city: string;
  role: UserRole;
}

export interface MoveInIntent {
  city: string;
  preferredAreas: string[];
  moveInWindowStart: string;
  moveInWindowEnd: string;
  stayLengthMonths: number;
  budget: MoneyRange;
}

export interface OccupantSnapshot {
  id: string;
  name: string;
  occupation: string;
  lifestyle: LifestyleProfile;
  preferences: RoommatePreferences;
}

export interface ListingAmenity {
  key: string;
  label: string;
}

export interface ListingSummary {
  id: string;
  slug: string;
  title: string;
  description: string;
  city: string;
  area: string;
  location: GeoPoint;
  monthlyRent: number;
  deposit: number;
  currency: string;
  availableFrom: string;
  minStayMonths: number;
  maxStayMonths?: number;
  capacity: number;
  vacantSlots: number;
  status: ListingStatus;
  listingType: ListingType;
  ownerId: string;
  ownerName: string;
  ownerVerificationLevel: VerificationLevel;
  requiredVerificationLevel: VerificationLevel;
  amenities: ListingAmenity[];
  houseRules: {
    smokingAllowed: boolean;
    petsAllowed: boolean;
    quietHours: string;
  };
  currentOccupants: OccupantSnapshot[];
  media: string[];
}

export interface CompatibilityBreakdown {
  budget: number;
  timing: number;
  location: number;
  lifestyle: number;
  household: number;
}

export interface CompatibilityResult {
  score: number;
  confidence: number;
  breakdown: CompatibilityBreakdown;
  blockers: string[];
  reasons: string[];
}

export interface MatchCandidate {
  seeker: UserSummary;
  intent: MoveInIntent;
  listing: ListingSummary;
}

export interface ListingSearchFilters {
  city?: string;
  minBudget?: number;
  maxBudget?: number;
  moveInDate?: string;
  listingType?: ListingType;
  requiredVerificationLevel?: VerificationLevel;
}

export interface ApplicationRecord {
  id: string;
  listingId: string;
  seekerId: string;
  status: ApplicationStatus;
  createdAt: string;
  compatibility: CompatibilityResult;
  coverNote: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  body: string;
  createdAt: string;
}
