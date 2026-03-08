import type { FastifyInstance } from "fastify";

export const registerHealthRoutes = async (app: FastifyInstance) => {
  app.get("/health", async () => ({
    status: "ok",
    service: "@coliving/api",
    timestamp: new Date().toISOString()
  }));
};
