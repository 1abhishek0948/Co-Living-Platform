import type { FastifyInstance } from "fastify";

import { store } from "../../lib/mock-data";

export const registerAuthRoutes = async (app: FastifyInstance) => {
  app.post<{
    Body: {
      fullName: string;
      email: string;
      password: string;
      city: string;
      role: "SEEKER" | "OWNER" | "ADMIN";
    };
  }>("/auth/register", async (request, reply) => {
    const { fullName, email, password, city, role } = request.body;

    if (!fullName?.trim() || !email?.trim() || !password?.trim() || !city?.trim() || !role) {
      return reply.code(400).send({
        message: "Full name, email, password, city, and role are required."
      });
    }

    try {
      const session = store.registerUser({
        fullName,
        email,
        password,
        city,
        role
      });

      return reply.code(201).send(session);
    } catch (error) {
      return reply.code(400).send({
        message: error instanceof Error ? error.message : "Unable to create account."
      });
    }
  });

  app.post<{
    Body: {
      email: string;
      password: string;
    };
  }>("/auth/login", async (request, reply) => {
    const { email, password } = request.body;

    if (!email?.trim() || !password?.trim()) {
      return reply.code(400).send({
        message: "Email and password are required."
      });
    }

    try {
      const session = store.loginUser({
        email,
        password
      });

      return reply.send(session);
    } catch (error) {
      return reply.code(401).send({
        message: error instanceof Error ? error.message : "Unable to log in."
      });
    }
  });
};
