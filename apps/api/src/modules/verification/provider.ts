export type VerificationProviderName = "PERSONA" | "ONFIDO";

export interface StartVerificationInput {
  userId: string;
  email: string;
  fullName: string;
}

export interface VerificationSession {
  provider: VerificationProviderName;
  sessionId: string;
  status: "created" | "pending" | "completed";
  redirectUrl?: string;
}

export interface VerificationWebhookEvent {
  provider: VerificationProviderName;
  userId: string;
  status: "pending" | "verified" | "manual_review" | "failed";
  riskScore?: number;
  raw: unknown;
}

export interface VerificationProvider {
  readonly name: VerificationProviderName;
  startVerification(input: StartVerificationInput): Promise<VerificationSession>;
  parseWebhook(payload: unknown): VerificationWebhookEvent;
}
