import { randomUUID } from "node:crypto";

import {
  calculateCompatibility,
  type ApplicationRecord,
  type AuthSession,
  type ChatMessage,
  type CompatibilityResult,
  type ListingSearchFilters,
  type LoginInput,
  type ListingSummary,
  type MatchCandidate,
  type MoveInIntent,
  type RegisterAccountInput,
  type UserRole,
  type UserSummary,
  type VerificationLevel
} from "@coliving/shared";

interface ConversationRecord {
  id: string;
  listingId: string;
  participantIds: string[];
}

type AuthCredential = {
  userId: string;
  password: string;
};

const users: UserSummary[] = [
  {
    id: "user-seeker-1",
    email: "maya@coliving.dev",
    fullName: "Maya Patel",
    age: 24,
    role: "SEEKER",
    bio: "Product designer relocating for a new role. I like clean spaces, quiet nights on weekdays, and shared dinners on weekends.",
    occupation: "Product Designer",
    city: "Bengaluru",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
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
  },
  {
    id: "user-seeker-2",
    email: "arjun@coliving.dev",
    fullName: "Arjun Sharma",
    age: 27,
    role: "SEEKER",
    bio: "Backend engineer seeking a furnished room near the metro. I cook a few times a week and prefer a calm, respectful household.",
    occupation: "Software Engineer",
    city: "Bengaluru",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    verification: {
      level: "BASIC",
      emailVerified: true,
      phoneVerified: true,
      provider: "PERSONA",
      riskScore: 0.22
    },
    lifestyle: {
      cleanliness: 4,
      noiseTolerance: 3,
      guestFrequency: 1,
      sociability: 2,
      cookingFrequency: 3,
      sleepSchedule: 2,
      workFromHomeDays: 5,
      smoking: "NO",
      pets: "NO_PETS"
    },
    preferences: {
      preferredNoise: 2,
      preferredCleanliness: 4,
      preferredGuestFrequency: 2,
      preferredSocialStyle: "PRIVATE",
      dealBreakers: ["smoking"],
      maxRoommates: 3
    }
  },
  {
    id: "user-owner-1",
    email: "owner@coliving.dev",
    fullName: "Nisha Menon",
    age: 35,
    role: "OWNER",
    bio: "Independent property manager focused on premium co-living spaces for students and working professionals.",
    occupation: "Property Manager",
    city: "Bengaluru",
    verification: {
      level: "KYC_VERIFIED",
      emailVerified: true,
      phoneVerified: true,
      idVerifiedAt: "2026-02-20T08:00:00.000Z",
      provider: "ONFIDO",
      riskScore: 0.03
    },
    lifestyle: {
      cleanliness: 4,
      noiseTolerance: 3,
      guestFrequency: 2,
      sociability: 4,
      cookingFrequency: 2,
      sleepSchedule: 2,
      workFromHomeDays: 0,
      smoking: "NO",
      pets: "ALL_OK"
    },
    preferences: {
      preferredNoise: 3,
      preferredCleanliness: 4,
      preferredGuestFrequency: 2,
      preferredSocialStyle: "BALANCED",
      dealBreakers: ["property damage"],
      maxRoommates: 4
    }
  }
];

const credentials = new Map<string, AuthCredential>([
  ["maya@coliving.dev", { userId: "user-seeker-1", password: "demo12345" }],
  ["arjun@coliving.dev", { userId: "user-seeker-2", password: "demo12345" }],
  ["owner@coliving.dev", { userId: "user-owner-1", password: "demo12345" }]
]);

const activeSessions = new Map<string, string>();

const intents = new Map<string, MoveInIntent>([
  [
    "user-seeker-1",
    {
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
    }
  ],
  [
    "user-seeker-2",
    {
      city: "Bengaluru",
      preferredAreas: ["Koramangala", "BTM", "HSR Layout"],
      moveInWindowStart: "2026-03-20",
      moveInWindowEnd: "2026-04-15",
      stayLengthMonths: 12,
      budget: {
        min: 12000,
        max: 20000,
        currency: "INR"
      }
    }
  ]
]);

const listings: ListingSummary[] = [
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
      },
      {
        id: "occ-2",
        name: "Rahul Verma",
        occupation: "MBA Student",
        lifestyle: {
          cleanliness: 4,
          noiseTolerance: 3,
          guestFrequency: 2,
          sociability: 4,
          cookingFrequency: 3,
          sleepSchedule: 3,
          workFromHomeDays: 0,
          smoking: "NO",
          pets: "ALL_OK"
        },
        preferences: {
          preferredNoise: 3,
          preferredCleanliness: 4,
          preferredGuestFrequency: 2,
          preferredSocialStyle: "SOCIAL",
          dealBreakers: ["unpaid bills"],
          maxRoommates: 3
        }
      }
    ],
    media: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
      "https://images.unsplash.com/photo-1494526585095-c41746248156"
    ]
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
      { key: "laundry", label: "In-unit laundry" },
      { key: "events", label: "Community events" }
    ],
    houseRules: {
      smokingAllowed: false,
      petsAllowed: false,
      quietHours: "12am - 7am"
    },
    currentOccupants: [
      {
        id: "occ-3",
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
    media: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    ]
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
      { key: "balcony", label: "Private balconies" },
      { key: "security", label: "24/7 secure access" }
    ],
    houseRules: {
      smokingAllowed: false,
      petsAllowed: true,
      quietHours: "11pm - 6am"
    },
    currentOccupants: [],
    media: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
      "https://images.unsplash.com/photo-1494526585095-c41746248156"
    ]
  }
];

const conversations: ConversationRecord[] = [
  {
    id: "conv-1",
    listingId: "listing-indigo-1",
    participantIds: ["user-owner-1", "user-seeker-1"]
  }
];

const messages: ChatMessage[] = [
  {
    id: "msg-1",
    conversationId: "conv-1",
    senderId: "user-owner-1",
    body: "Hi Maya, the room is still available. Would you like to schedule a virtual tour?",
    createdAt: "2026-03-06T10:00:00.000Z"
  },
  {
    id: "msg-2",
    conversationId: "conv-1",
    senderId: "user-seeker-1",
    body: "Yes, a tour this weekend would work well.",
    createdAt: "2026-03-06T10:05:00.000Z"
  }
];

const buildApplication = (seekerId: string, listingId: string, coverNote: string): ApplicationRecord => {
  const seeker = users.find((candidate) => candidate.id === seekerId);
  const intent = intents.get(seekerId);
  const listing = listings.find((candidate) => candidate.id === listingId);

  if (!seeker || !intent || !listing) {
    throw new Error("Unable to create application for unknown seeker or listing.");
  }

  return {
    id: randomUUID(),
    listingId,
    seekerId,
    status: "SUBMITTED",
    createdAt: new Date().toISOString(),
    compatibility: calculateCompatibility({
      seeker,
      intent,
      listing
    }),
    coverNote
  };
};

const applications: ApplicationRecord[] = [
  buildApplication(
    "user-seeker-1",
    "listing-indigo-1",
    "The location and household rhythm line up well with my work schedule."
  )
];

const normalizeVerificationRank = (level: VerificationLevel) => {
  switch (level) {
    case "UNVERIFIED":
      return 0;
    case "BASIC":
      return 1;
    case "KYC_PENDING":
      return 2;
    case "KYC_VERIFIED":
      return 3;
    case "MANUAL_REVIEW":
      return 4;
  }
};

const normalizeEmail = (email: string) => email.trim().toLowerCase();

const defaultLifestyle = {
  cleanliness: 3,
  noiseTolerance: 3,
  guestFrequency: 2,
  sociability: 3,
  cookingFrequency: 2,
  sleepSchedule: 3,
  workFromHomeDays: 2,
  smoking: "NO" as const,
  pets: "NO_PETS" as const
};

const defaultPreferences = {
  preferredNoise: 3,
  preferredCleanliness: 3,
  preferredGuestFrequency: 2,
  preferredSocialStyle: "BALANCED" as const,
  dealBreakers: ["indoor smoking"],
  maxRoommates: 3,
  genderPreference: "ANY" as const
};

const defaultIntentForCity = (city: string): MoveInIntent => ({
  city,
  preferredAreas: [],
  moveInWindowStart: "2026-03-15",
  moveInWindowEnd: "2026-04-15",
  stayLengthMonths: 6,
  budget: {
    min: 10000,
    max: 22000,
    currency: "INR"
  }
});

const createSession = (user: UserSummary): AuthSession => {
  const token = `session_${randomUUID()}`;
  activeSessions.set(token, user.id);
  const intent = intents.get(user.id);

  return {
    token,
    user,
    ...(intent ? { intent } : {})
  };
};

const createUserSummary = (input: Omit<RegisterAccountInput, "password">): UserSummary => ({
  id: `user-${input.role.toLowerCase()}-${randomUUID().slice(0, 8)}`,
  email: normalizeEmail(input.email),
  fullName: input.fullName,
  age: 25,
  role: input.role,
  bio:
    input.role === "OWNER"
      ? "New owner account preparing co-living inventory and tenant workflows."
      : "New seeker account ready to explore listings and roommate matches.",
  occupation: input.role === "OWNER" ? "Property Owner" : "Working Professional",
  city: input.city,
  verification: {
    level: "UNVERIFIED",
    emailVerified: true,
    phoneVerified: false
  },
  lifestyle: defaultLifestyle,
  preferences: defaultPreferences
});

export const store = {
  getUsers: () => users,
  getUserById: (id: string) => users.find((user) => user.id === id),
  getUserByEmail: (email: string) => users.find((user) => user.email === normalizeEmail(email)),
  getIntentByUserId: (userId: string) => intents.get(userId),
  getListings: (filters: ListingSearchFilters = {}) =>
    listings.filter((listing) => {
      if (filters.city && listing.city.toLowerCase() !== filters.city.toLowerCase()) {
        return false;
      }

      if (filters.minBudget && listing.monthlyRent < filters.minBudget) {
        return false;
      }

      if (filters.maxBudget && listing.monthlyRent > filters.maxBudget) {
        return false;
      }

      if (filters.moveInDate && new Date(listing.availableFrom) > new Date(filters.moveInDate)) {
        return false;
      }

      if (filters.listingType && listing.listingType !== filters.listingType) {
        return false;
      }

      if (
        filters.requiredVerificationLevel &&
        normalizeVerificationRank(listing.requiredVerificationLevel) <
          normalizeVerificationRank(filters.requiredVerificationLevel)
      ) {
        return false;
      }

      return listing.status === "PUBLISHED";
    }),
  getListingById: (id: string) => listings.find((listing) => listing.id === id),
  getListingBySlug: (slug: string) => listings.find((listing) => listing.slug === slug),
  getMatchesForSeeker: (userId: string) => {
    const seeker = users.find((user) => user.id === userId);
    const intent = intents.get(userId);

    if (!seeker || !intent) {
      return [];
    }

    return listings
      .map((listing) => ({
        listing,
        compatibility: calculateCompatibility({
          seeker,
          intent,
          listing
        } satisfies MatchCandidate)
      }))
      .sort((left, right) => right.compatibility.score - left.compatibility.score);
  },
  getApplications: () => applications,
  getApplicationsForListing: (listingId: string) =>
    applications.filter((application) => application.listingId === listingId),
  createApplication: (input: {
    seekerId: string;
    listingId: string;
    coverNote: string;
  }) => {
    const application = buildApplication(input.seekerId, input.listingId, input.coverNote);
    applications.unshift(application);
    return application;
  },
  updateVerification: (userId: string, payload: { level: VerificationLevel; riskScore?: number }) => {
    const user = users.find((candidate) => candidate.id === userId);

    if (!user) {
      return undefined;
    }

    user.verification.level = payload.level;
    if (payload.riskScore !== undefined) {
      user.verification.riskScore = payload.riskScore;
    } else {
      delete user.verification.riskScore;
    }

    if (payload.level === "KYC_VERIFIED") {
      user.verification.idVerifiedAt = new Date().toISOString();
    }

    return user.verification;
  },
  getConversation: (conversationId: string) =>
    conversations.find((conversation) => conversation.id === conversationId),
  getConversationByListingAndSeeker: (listingId: string, seekerId: string) => {
    const listing = listings.find((candidate) => candidate.id === listingId);
    if (!listing) {
      return undefined;
    }

    return conversations.find(
      (conversation) =>
        conversation.listingId === listingId &&
        conversation.participantIds.includes(seekerId) &&
        conversation.participantIds.includes(listing.ownerId)
    );
  },
  ensureConversation: (listingId: string, seekerId: string) => {
    const existing = store.getConversationByListingAndSeeker(listingId, seekerId);
    if (existing) {
      return existing;
    }

    const listing = listings.find((candidate) => candidate.id === listingId);
    if (!listing) {
      throw new Error("Listing not found.");
    }

    const conversation: ConversationRecord = {
      id: randomUUID(),
      listingId,
      participantIds: [listing.ownerId, seekerId]
    };
    conversations.push(conversation);
    return conversation;
  },
  getMessages: (conversationId: string) =>
    messages
      .filter((message) => message.conversationId === conversationId)
      .sort((left, right) => left.createdAt.localeCompare(right.createdAt)),
  addMessage: (input: { conversationId: string; senderId: string; body: string }) => {
    const message: ChatMessage = {
      id: randomUUID(),
      conversationId: input.conversationId,
      senderId: input.senderId,
      body: input.body,
      createdAt: new Date().toISOString()
    };
    messages.push(message);
    return message;
  },
  registerUser: (input: RegisterAccountInput) => {
    const email = normalizeEmail(input.email);
    if (credentials.has(email)) {
      throw new Error("An account with this email already exists.");
    }

    const user = createUserSummary({
      fullName: input.fullName.trim(),
      email,
      city: input.city.trim(),
      role: input.role
    });

    users.unshift(user);
    credentials.set(email, {
      userId: user.id,
      password: input.password
    });

    if (user.role === "SEEKER") {
      intents.set(user.id, defaultIntentForCity(user.city));
    }

    return createSession(user);
  },
  loginUser: (input: LoginInput) => {
    const email = normalizeEmail(input.email);
    const credential = credentials.get(email);

    if (!credential || credential.password !== input.password) {
      throw new Error("Invalid email or password.");
    }

    const user = users.find((candidate) => candidate.id === credential.userId);

    if (!user) {
      throw new Error("User account no longer exists.");
    }

    return createSession(user);
  }
};

export type MatchListingRecord = {
  listing: ListingSummary;
  compatibility: CompatibilityResult;
};
