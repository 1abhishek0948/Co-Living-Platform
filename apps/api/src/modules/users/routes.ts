import type { FastifyInstance } from "fastify";

import { store } from "../../lib/mock-data";

export const registerUserRoutes = async (app: FastifyInstance) => {
  app.get("/users", async () =>
    store.getUsers().map((user) => ({
      ...user,
      intent: store.getIntentByUserId(user.id)
    }))
  );

  app.get<{ Params: { id: string } }>("/users/:id", async (request, reply) => {
    const user = store.getUserById(request.params.id);

    if (!user) {
      return reply.code(404).send({ message: "User not found." });
    }

    return {
      ...user,
      intent: store.getIntentByUserId(user.id)
    };
  });
};
