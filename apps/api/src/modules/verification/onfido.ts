import { randomUUID } from "node:crypto";

import { env } from "../../config/env";
import type {
  StartVerificationInput,
  VerificationProvider,
  VerificationSession,
  VerificationWebhookEvent
} from "./provider";

export class OnfidoProvider implements VerificationProvider {
  readonly name = "ONFIDO" as const;

  async startVerification(input: StartVerificationInput): Promise<VerificationSession> {
    return {
      provider: this.name,
      sessionId: `onfido_${randomUUID()}`,
      status: "created",
      redirectUrl: `https://onfido.example/run?workflow=${env.onfidoWorkflowRunId}&applicant=${input.userId}`
    };
  }

  parseWebhook(payload: unknown): VerificationWebhookEvent {
    const event = payload as {
      payload?: {
        resource_type?: string;
        action?: "workflow_run.completed" | "workflow_run.awaiting_input" | "workflow_run.failed";
        object?: {
          applicant_id?: string;
          dashboard_url?: string;
        };
      };
    };

    return {
      provider: this.name,
      userId: event.payload?.object?.applicant_id ?? "unknown",
      status:
        event.payload?.action === "workflow_run.completed"
          ? "verified"
          : event.payload?.action === "workflow_run.failed"
            ? "failed"
            : "pending",
      raw: {
        payload,
        dashboardUrl: event.payload?.object?.dashboard_url
      }
    };
  }
}
