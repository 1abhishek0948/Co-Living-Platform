import { PrismaClient, VerificationLevel, ListingStatus, ListingType, UserRole } from "@prisma/client";

const prisma = new PrismaClient();

const main = async () => {
  const owner = await prisma.user.upsert({
    where: { email: "owner@coliving.dev" },
    update: {},
    create: {
      email: "owner@coliving.dev",
      fullName: "Nisha Menon",
      role: UserRole.OWNER,
      city: "Bengaluru",
      verificationState: {
        create: {
          level: VerificationLevel.KYC_VERIFIED,
          emailVerified: true,
          phoneVerified: true
        }
      }
    }
  });

  const seeker = await prisma.user.upsert({
    where: { email: "maya@coliving.dev" },
    update: {},
    create: {
      email: "maya@coliving.dev",
      fullName: "Maya Patel",
      role: UserRole.SEEKER,
      city: "Bengaluru",
      verificationState: {
        create: {
          level: VerificationLevel.KYC_VERIFIED,
          emailVerified: true,
          phoneVerified: true
        }
      },
      profile: {
        create: {
          bio: "Product designer relocating for a new role.",
          age: 24,
          occupation: "Product Designer",
          cleanliness: 5,
          noiseTolerance: 2,
          guestFrequency: 2,
          sociability: 3,
          cookingFreq: 4,
          sleepSchedule: 2,
          workFromHome: 3,
          smoking: "NO",
          pets: "CATS_OK"
        }
      },
      roommatePreference: {
        create: {
          preferredNoise: 2,
          preferredCleanliness: 5,
          preferredGuestFreq: 2,
          preferredSocialStyle: "BALANCED",
          maxRoommates: 2,
          dealBreakers: ["indoor smoking", "frequent parties"]
        }
      },
      moveInIntents: {
        create: {
          city: "Bengaluru",
          preferredAreas: ["Indiranagar", "Domlur"],
          moveInWindowStart: new Date("2026-03-15"),
          moveInWindowEnd: new Date("2026-04-05"),
          stayLengthMonths: 10,
          budgetMin: 15000,
          budgetMax: 25000,
          currency: "INR"
        }
      }
    }
  });

  const existingProperty = await prisma.property.findFirst({
    where: {
      ownerId: owner.id,
      name: "Indigo Court"
    }
  });

  const property =
    existingProperty ??
    (await prisma.property.create({
      data: {
        ownerId: owner.id,
        name: "Indigo Court",
        description: "Managed co-living property near Domlur flyover.",
        city: "Bengaluru",
        area: "Domlur",
        address1: "12 Residency Lane",
        country: "IN",
        latitude: 12.9601,
        longitude: 77.6387,
        units: {
          create: {
            name: "3BHK Suite",
            bedrooms: 3,
            bathrooms: 3,
            baseRent: 22000,
            deposit: 44000,
            currency: "INR",
            listings: {
              create: {
                slug: "indigo-court-domlur-suite",
                title: "Indigo Court | Furnished private room in Domlur",
                description: "Premium 3BHK co-living suite with study corner and Wi-Fi.",
                listingType: ListingType.ROOM,
                status: ListingStatus.PUBLISHED,
                monthlyRent: 22000,
                deposit: 44000,
                currency: "INR",
                availableFrom: new Date("2026-03-18"),
                minStayMonths: 6,
                maxStayMonths: 18,
                capacity: 3,
                vacantSlots: 1,
                requiredVerificationLevel: VerificationLevel.BASIC,
                houseRules: {
                  smokingAllowed: false,
                  petsAllowed: true,
                  quietHours: "11pm - 7am"
                },
                amenities: [
                  { key: "wifi", label: "250 Mbps Wi-Fi" },
                  { key: "cleaning", label: "Weekly housekeeping" }
                ],
                media: []
              }
            }
          }
        }
      }
    }));

  console.log("Seeded owner:", owner.email);
  console.log("Seeded seeker:", seeker.email);
  console.log("Seeded property:", property.name);
};

main()
  .catch(async (error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
