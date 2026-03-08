import "dotenv/config";

const required = (value: string | undefined, fallback: string) => value ?? fallback;

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.API_PORT ?? process.env.PORT ?? 4000),
  databaseUrl: required(process.env.DATABASE_URL, "postgresql://postgres:postgres@localhost:5432/coliving"),
  redisUrl: required(process.env.REDIS_URL, "redis://localhost:6379"),
  jwtSecret: required(process.env.JWT_SECRET, "replace-me"),
  stripeSecretKey: process.env.STRIPE_SECRET_KEY ?? "",
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET ?? "",
  stripeConnectWebhookSecret: process.env.STRIPE_CONNECT_WEBHOOK_SECRET ?? "",
  personaApiKey: process.env.PERSONA_API_KEY ?? "",
  personaTemplateId: process.env.PERSONA_TEMPLATE_ID ?? "",
  onfidoApiToken: process.env.ONFIDO_API_TOKEN ?? "",
  onfidoWorkflowRunId: process.env.ONFIDO_WORKFLOW_RUN_ID ?? ""
} as const;
