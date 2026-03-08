import { randomUUID } from "node:crypto";

import type {
  ConnectedAccountSession,
  DepositIntent,
  PaymentProvider,
  PaymentWebhookEvent
} from "./provider";

export class StripePaymentProvider implements PaymentProvider {
  async createOwnerOnboarding(ownerId: string): Promise<ConnectedAccountSession> {
    const accountId = `acct_${randomUUID().replaceAll("-", "").slice(0, 16)}`;

    return {
      accountId,
      onboardingUrl: `https://connect.stripe.example/onboard/${ownerId}`,
      refreshUrl: "https://app.example.com/owners/payments/refresh"
    };
  }

  async createDepositIntent(input: {
    listingId: string;
    amount: number;
    currency: string;
    applicationId?: string;
  }): Promise<DepositIntent> {
    return {
      intentId: `pi_${randomUUID().replaceAll("-", "").slice(0, 18)}`,
      clientSecret: `pi_secret_${randomUUID().replaceAll("-", "")}`,
      amount: input.amount,
      currency: input.currency
    };
  }

  parseWebhook(payload: unknown): PaymentWebhookEvent {
    const event = payload as {
      type?: string;
      data?: {
        object?: {
          id?: string;
        };
      };
    };

    return {
      eventType: event.type ?? "unknown",
      subjectId: event.data?.object?.id ?? "unknown",
      raw: payload
    };
  }
}
