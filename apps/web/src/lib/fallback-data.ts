import {
  calculateCompatibility,
  type ListingSummary,
  type MatchCandidate,
  type MoveInIntent,
  type UserSummary
} from "@coliving/shared";

export const sampleSeeker: UserSummary = {
  id: "user-seeker-1",
  email: "maya@coliving.dev",
  fullName: "Maya Patel",
  age: 24,
  role: "SEEKER",
  bio: "Product designer relocating for a new role. I like clean spaces, quiet nights on weekdays, and shared dinners on weekends.",
  occupation: "Product Designer",
  city: "Bengaluru",
  verification: {
    level: "KYC_VERIFIED",
    emailVerified: true,
    phoneVerified: true,
    idVerifiedAt: "2026-03-01T09:00:00.000Z",
    provider: "PERSONA",
    riskScore: 0.08
  },
  lifestyle: {
    cleanliness: 5,
    noiseTolerance: 2,
    guestFrequency: 2,
    sociability: 3,
    cookingFrequency: 4,
    sleepSchedule: 2,
    workFromHomeDays: 3,
    smoking: "NO",
    pets: "CATS_OK"
  },
  preferences: {
    preferredNoise: 2,
    preferredCleanliness: 5,
    preferredGuestFrequency: 2,
    preferredSocialStyle: "BALANCED",
    dealBreakers: ["indoor smoking", "frequent parties"],
    maxRoommates: 2,
    genderPreference: "ANY"
  }
};

export const sampleIntent: MoveInIntent = {
  city: "Bengaluru",
  preferredAreas: ["Indiranagar", "Domlur", "HAL"],
  moveInWindowStart: "2026-03-15",
  moveInWindowEnd: "2026-04-05",
  stayLengthMonths: 10,
  budget: {
    min: 15000,
    max: 25000,
    currency: "INR"
  }
};

export const sampleListings: ListingSummary[] = [
  {
    id: "listing-indigo-1",
    slug: "indigo-court-domlur-suite",
    title: "Indigo Court | Furnished private room in Domlur",
    description: "Premium 3BHK co-living suite with a dedicated study corner, strong Wi-Fi, and a managed cleaning schedule.",
    city: "Bengaluru",
    area: "Domlur",
    location: {
      lat: 12.9601,
      lng: 77.6387
    },
    monthlyRent: 22000,
    deposit: 44000,
    currency: "INR",
    availableFrom: "2026-03-18",
    minStayMonths: 6,
    maxStayMonths: 18,
    capacity: 3,
    vacantSlots: 1,
    status: "PUBLISHED",
    listingType: "ROOM",
    ownerId: "user-owner-1",
    ownerName: "Nisha Menon",
    ownerVerificationLevel: "KYC_VERIFIED",
    requiredVerificationLevel: "BASIC",
    amenities: [
      { key: "wifi", label: "250 Mbps Wi-Fi" },
      { key: "cleaning", label: "Weekly housekeeping" },
      { key: "metro", label: "12 min to metro" }
    ],
    houseRules: {
      smokingAllowed: false,
      petsAllowed: true,
      quietHours: "11pm - 7am"
    },
    currentOccupants: [
      {
        id: "occ-1",
        name: "Ananya Rao",
        occupation: "Consultant",
        lifestyle: {
          cleanliness: 5,
          noiseTolerance: 2,
          guestFrequency: 2,
          sociability: 3,
          cookingFrequency: 2,
          sleepSchedule: 2,
          workFromHomeDays: 2,
          smoking: "NO",
          pets: "CATS_OK"
        },
        preferences: {
          preferredNoise: 2,
          preferredCleanliness: 5,
          preferredGuestFrequency: 2,
          preferredSocialStyle: "BALANCED",
          dealBreakers: ["smoking"],
          maxRoommates: 3
        }
      }
    ],
    media: []
  },
  {
    id: "listing-canvas-1",
    slug: "canvas-house-koramangala-shared-bed",
    title: "Canvas House | Shared bed near startup offices",
    description: "Budget-friendly managed co-living with a community kitchen, reliable Wi-Fi, and weekly social events.",
    city: "Bengaluru",
    area: "Koramangala",
    location: {
      lat: 12.9352,
      lng: 77.6245
    },
    monthlyRent: 14500,
    deposit: 25000,
    currency: "INR",
    availableFrom: "2026-03-25",
    minStayMonths: 3,
    maxStayMonths: 12,
    capacity: 4,
    vacantSlots: 2,
    status: "PUBLISHED",
    listingType: "BED",
    ownerId: "user-owner-1",
    ownerName: "Nisha Menon",
    ownerVerificationLevel: "KYC_VERIFIED",
    requiredVerificationLevel: "UNVERIFIED",
    amenities: [
      { key: "wifi", label: "150 Mbps Wi-Fi" },
      { key: "events", label: "Community events" }
    ],
    houseRules: {
      smokingAllowed: false,
      petsAllowed: false,
      quietHours: "12am - 7am"
    },
    currentOccupants: [
      {
        id: "occ-2",
        name: "Sana Khan",
        occupation: "Marketing Manager",
        lifestyle: {
          cleanliness: 3,
          noiseTolerance: 3,
          guestFrequency: 3,
          sociability: 5,
          cookingFrequency: 2,
          sleepSchedule: 3,
          workFromHomeDays: 1,
          smoking: "NO",
          pets: "NO_PETS"
        },
        preferences: {
          preferredNoise: 3,
          preferredCleanliness: 3,
          preferredGuestFrequency: 3,
          preferredSocialStyle: "SOCIAL",
          dealBreakers: ["missed chores"],
          maxRoommates: 4
        }
      }
    ],
    media: []
  },
  {
    id: "listing-atelier-1",
    slug: "atelier-residences-indiranagar-apartment",
    title: "Atelier Residences | Full serviced apartment for a small group",
    description: "Managed 2BHK apartment with private balconies, concierge support, and premium furnishings.",
    city: "Bengaluru",
    area: "Indiranagar",
    location: {
      lat: 12.9719,
      lng: 77.6412
    },
    monthlyRent: 38000,
    deposit: 76000,
    currency: "INR",
    availableFrom: "2026-04-10",
    minStayMonths: 6,
    maxStayMonths: 24,
    capacity: 2,
    vacantSlots: 2,
    status: "PUBLISHED",
    listingType: "APARTMENT",
    ownerId: "user-owner-1",
    ownerName: "Nisha Menon",
    ownerVerificationLevel: "KYC_VERIFIED",
    requiredVerificationLevel: "KYC_VERIFIED",
    amenities: [
      { key: "wifi", label: "300 Mbps Wi-Fi" },
      { key: "security", label: "24/7 secure access" }
    ],
    houseRules: {
      smokingAllowed: false,
      petsAllowed: true,
      quietHours: "11pm - 6am"
    },
    currentOccupants: [],
    media: []
  }
];

export const sampleMatches = sampleListings
  .map((listing) => ({
    listing,
    compatibility: calculateCompatibility({
      seeker: sampleSeeker,
      intent: sampleIntent,
      listing
    } satisfies MatchCandidate)
  }))
  .sort((left, right) => right.compatibility.score - left.compatibility.score);
