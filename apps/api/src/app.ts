import Fastify from "fastify";
import cors from "@fastify/cors";

import { registerApplicationRoutes } from "./modules/applications/routes";
import { registerAuthRoutes } from "./modules/auth/routes";
import { registerChatRoutes } from "./modules/chat/routes";
import { registerHealthRoutes } from "./modules/health/routes";
import { registerListingRoutes } from "./modules/listings/routes";
import { registerMatchingRoutes } from "./modules/matching/routes";
import { registerPaymentRoutes } from "./modules/payments/service";
import { registerUserRoutes } from "./modules/users/routes";
import { registerVerificationRoutes } from "./modules/verification/service";

export const buildApp = async () => {
  const app = Fastify({
    logger: true
  });

  await app.register(cors, {
    origin: true
  });

  app.get("/", async () => ({
    name: "Co-Living Space Platform API",
    version: "0.1.0",
    docs: {
      health: "/health",
      listings: "/listings",
      matching: "/matching/seeker/user-seeker-1"
    }
  }));

  await registerHealthRoutes(app);
  await registerAuthRoutes(app);
  await registerUserRoutes(app);
  await registerListingRoutes(app);
  await registerMatchingRoutes(app);
  await registerApplicationRoutes(app);
  await registerVerificationRoutes(app);
  await registerPaymentRoutes(app);
  await registerChatRoutes(app);

  return app;
};
