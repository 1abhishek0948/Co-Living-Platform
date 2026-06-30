# Co-Living Space Platform

Greenfield scaffold for a co-living marketplace focused on three product surfaces:

- discovery for rooms, beds, and apartments
- compatibility-based roommate matching
- owner operations with verified profiles, KYC, and payout onboarding

## Stack

- `apps/web`: Next.js App Router frontend
- `apps/api`: Fastify API with modular route boundaries
- `packages/shared`: shared domain contracts and the explainable matching engine
- `apps/api/prisma/schema.prisma`: production-facing relational model
- `docker-compose.yml`: local PostgreSQL, Redis, and S3-compatible object storage
- `infra/terraform`: starter AWS deployment resources

## What is implemented

- monorepo package structure with shared TypeScript config
- listing discovery UI and typed API client
- compatibility engine with weighted scoring and blocker detection
- mock-backed API routes for users, listings, matching, applications, chat, verification, and payments
- provider abstractions for Persona, Entrust/Onfido, and Stripe Connect
- Prisma schema covering users, listings, applications, conversations, payouts, and audit logging

## Local development

1. Copy `.env.example` to `.env`.
2. Start infrastructure:

```bash
docker compose up -d
```

3. Install dependencies:

```bash
pnpm install
```

4. Generate Prisma client and run the seed:

```bash
pnpm db:generate
pnpm db:seed
```

5. Run the apps:

```bash
pnpm dev
```

- Web: `http://localhost:3000`
- API: `http://localhost:4000`
- Health: `http://localhost:4000/health`
- Sample matching route: `http://localhost:4000/matching/seeker/user-seeker-1`

## API surface

- `GET /health`
- `GET /users`
- `GET /users/:id`
- `GET /listings`
- `GET /listings/:slug`
- `GET /matching/seeker/:userId`
- `POST /applications`
- `POST /verification/start`
- `POST /verification/webhooks/:provider`
- `POST /payments/connect/onboard`
- `POST /payments/deposits`
- `POST /chat/conversations`
- `GET /chat/conversations/:conversationId/messages`
- `POST /chat/conversations/:conversationId/messages`


# Co-Living-Platform
