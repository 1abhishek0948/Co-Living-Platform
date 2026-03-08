import { randomUUID } from "node:crypto";

import { env } from "../../config/env";
import type {
  StartVerificationInput,
  VerificationProvider,
  VerificationSession,
  VerificationWebhookEvent
} from "./provider";

export class PersonaProvider implements VerificationProvider {
  readonly name = "PERSONA" as const;

  async startVerification(input: StartVerificationInput): Promise<VerificationSession> {
    return {
      provider: this.name,
      sessionId: `persona_${randomUUID()}`,
      status: "created",
      redirectUrl: `https://withpersona.example/start?template=${env.personaTemplateId}&reference-id=${input.userId}`
    };
  }

  parseWebhook(payload: unknown): VerificationWebhookEvent {
    const event = payload as {
      data?: {
        attributes?: {
          referenceId?: string;
          status?: "pending" | "completed" | "failed";
          fields?: {
            riskScore?: number;
          };
        };
      };
    };

    return {
      provider: this.name,
      userId: event.data?.attributes?.referenceId ?? "unknown",
      status:
        event.data?.attributes?.status === "completed"
          ? "verified"
          : event.data?.attributes?.status === "failed"
            ? "failed"
            : "pending",
      ...(event.data?.attributes?.fields?.riskScore !== undefined
        ? { riskScore: event.data.attributes.fields.riskScore }
        : {}),
      raw: payload
    };
  }
}
