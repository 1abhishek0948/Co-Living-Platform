import type { FastifyInstance } from "fastify";

import { store } from "../../lib/mock-data";

export const registerMatchingRoutes = async (app: FastifyInstance) => {
  app.get<{ Params: { userId: string } }>("/matching/seeker/:userId", async (request, reply) => {
    const user = store.getUserById(request.params.userId);

    if (!user) {
      return reply.code(404).send({ message: "User not found." });
    }

    return {
      seeker: user,
      intent: store.getIntentByUserId(user.id),
      matches: store.getMatchesForSeeker(user.id)
    };
  });
};
