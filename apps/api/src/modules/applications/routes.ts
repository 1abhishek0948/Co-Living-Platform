import type { FastifyInstance } from "fastify";

import { store } from "../../lib/mock-data";

export const registerApplicationRoutes = async (app: FastifyInstance) => {
  app.get("/applications", async () => store.getApplications());

  app.post<{
    Body: {
      seekerId: string;
      listingId: string;
      coverNote: string;
    };
  }>("/applications", async (request, reply) => {
    const { seekerId, listingId, coverNote } = request.body;

    try {
      const application = store.createApplication({ seekerId, listingId, coverNote });
      const conversation = store.ensureConversation(listingId, seekerId);

      return reply.code(201).send({
        application,
        conversation
      });
    } catch (error) {
      return reply.code(400).send({
        message: error instanceof Error ? error.message : "Unable to create application."
      });
    }
  });
};
