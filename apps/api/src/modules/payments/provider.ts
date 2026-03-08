export interface ConnectedAccountSession {
  accountId: string;
  onboardingUrl: string;
  refreshUrl: string;
}

export interface DepositIntent {
  intentId: string;
  clientSecret: string;
  amount: number;
  currency: string;
}

export interface PaymentWebhookEvent {
  eventType: string;
  subjectId: string;
  raw: unknown;
}

export interface PaymentProvider {
  createOwnerOnboarding(ownerId: string): Promise<ConnectedAccountSession>;
  createDepositIntent(input: {
    listingId: string;
    amount: number;
    currency: string;
    applicationId?: string;
  }): Promise<DepositIntent>;
  parseWebhook(payload: unknown): PaymentWebhookEvent;
}
