import type { FastifyInstance } from "fastify";

import { store } from "../../lib/mock-data";

export const registerListingRoutes = async (app: FastifyInstance) => {
  app.get<{
    Querystring: {
      city?: string;
      minBudget?: string;
      maxBudget?: string;
      moveInDate?: string;
      listingType?: "ROOM" | "BED" | "APARTMENT";
      requiredVerificationLevel?: "UNVERIFIED" | "BASIC" | "KYC_PENDING" | "KYC_VERIFIED" | "MANUAL_REVIEW";
    };
  }>("/listings", async (request) => {
    const { query } = request;

    const filters = {
      ...(query.city ? { city: query.city } : {}),
      ...(query.minBudget ? { minBudget: Number(query.minBudget) } : {}),
      ...(query.maxBudget ? { maxBudget: Number(query.maxBudget) } : {}),
      ...(query.moveInDate ? { moveInDate: query.moveInDate } : {}),
      ...(query.listingType ? { listingType: query.listingType } : {}),
      ...(query.requiredVerificationLevel
        ? { requiredVerificationLevel: query.requiredVerificationLevel }
        : {})
    };

    return store.getListings(filters);
  });

  app.get<{ Params: { slug: string } }>("/listings/:slug", async (request, reply) => {
    const listing = store.getListingBySlug(request.params.slug);

    if (!listing) {
      return reply.code(404).send({ message: "Listing not found." });
    }

    return {
      ...listing,
      applications: store.getApplicationsForListing(listing.id)
    };
  });
};
