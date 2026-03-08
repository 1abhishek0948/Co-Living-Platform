import type { FastifyInstance } from "fastify";

import { store } from "../../lib/mock-data";
import { OnfidoProvider } from "./onfido";
import { PersonaProvider } from "./persona";
import type { VerificationProviderName } from "./provider";

const providers = {
  PERSONA: new PersonaProvider(),
  ONFIDO: new OnfidoProvider()
} as const;

const toVerificationLevel = (status: "pending" | "verified" | "manual_review" | "failed") => {
  switch (status) {
    case "verified":
      return "KYC_VERIFIED" as const;
    case "manual_review":
      return "MANUAL_REVIEW" as const;
    case "pending":
      return "KYC_PENDING" as const;
    case "failed":
      return "BASIC" as const;
  }
};

export const registerVerificationRoutes = async (app: FastifyInstance) => {
  app.get<{ Params: { userId: string } }>("/verification/:userId", async (request, reply) => {
    const user = store.getUserById(request.params.userId);

    if (!user) {
      return reply.code(404).send({ message: "User not found." });
    }

    return user.verification;
  });

  app.post<{
    Body: {
      userId: string;
      provider?: VerificationProviderName;
    };
  }>("/verification/start", async (request, reply) => {
    const user = store.getUserById(request.body.userId);
    if (!user) {
      return reply.code(404).send({ message: "User not found." });
    }

    const provider = providers[request.body.provider ?? "PERSONA"];
    const session = await provider.startVerification({
      userId: user.id,
      email: `${user.id}@example.com`,
      fullName: user.fullName
    });

    const verification = store.updateVerification(user.id, {
      level: "KYC_PENDING",
      ...(user.verification.riskScore !== undefined
        ? { riskScore: user.verification.riskScore }
        : {})
    });

    return reply.code(201).send({
      session,
      verification
    });
  });

  app.post<{ Params: { provider: VerificationProviderName } }>(
    "/verification/webhooks/:provider",
    async (request, reply) => {
      const provider = providers[request.params.provider];
      const event = provider.parseWebhook(request.body);
      const verification = store.updateVerification(event.userId, {
        level: toVerificationLevel(event.status),
        ...(event.riskScore !== undefined ? { riskScore: event.riskScore } : {})
      });

      return reply.code(202).send({
        accepted: true,
        event,
        verification
      });
    }
  );
};
