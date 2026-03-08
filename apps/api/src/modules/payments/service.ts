import type { FastifyInstance } from "fastify";

import { store } from "../../lib/mock-data";
import { StripePaymentProvider } from "./stripe";

const paymentProvider = new StripePaymentProvider();

export const registerPaymentRoutes = async (app: FastifyInstance) => {
  app.post<{
    Body: {
      ownerId: string;
    };
  }>("/payments/connect/onboard", async (request, reply) => {
    const owner = store.getUserById(request.body.ownerId);
    if (!owner || owner.role !== "OWNER") {
      return reply.code(404).send({ message: "Owner not found." });
    }

    const session = await paymentProvider.createOwnerOnboarding(owner.id);

    return reply.code(201).send({
      ownerId: owner.id,
      session
    });
  });

  app.post<{
    Body: {
      listingId: string;
      amount: number;
      currency: string;
      applicationId?: string;
    };
  }>("/payments/deposits", async (request, reply) => {
    const listing = store.getListingById(request.body.listingId);

    if (!listing) {
      return reply.code(404).send({ message: "Listing not found." });
    }

    const depositIntent = await paymentProvider.createDepositIntent(request.body);

    return reply.code(201).send({
      listingId: listing.id,
      ownerId: listing.ownerId,
      depositIntent
    });
  });

  app.post("/payments/webhooks/stripe", async (request, reply) => {
    const event = paymentProvider.parseWebhook(request.body);

    return reply.code(202).send({
      accepted: true,
      event
    });
  });
};
