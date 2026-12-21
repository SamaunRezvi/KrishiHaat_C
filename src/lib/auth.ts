import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { db, mongoClient } from "./mongo";

const trustedOrigins = (process.env.TRUSTED_ORIGINS || process.env.BETTER_AUTH_URL || "http://localhost:3000")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const googleReady = process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET;

export const auth = betterAuth({
  database: mongodbAdapter(db, { client: mongoClient }),
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins,
  emailAndPassword: { enabled: true, minPasswordLength: 6, autoSignIn: true },
  socialProviders: googleReady
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID as string,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
      }
    : {},
  user: {
    additionalFields: {
      role: { type: "string", required: false, defaultValue: "user", input: true },
      phone: { type: "string", required: false, input: true },
      district: { type: "string", required: false, input: true },
      address: { type: "string", required: false, input: true },
      farmName: { type: "string", required: false, input: true },
      isVerified: { type: "boolean", required: false, defaultValue: false, input: false },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          // Only "user" or "operator" can be picked at sign up. Anything else becomes "user".
          const role = (user as { role?: string }).role === "operator" ? "operator" : "user";
          return { data: { ...user, role, isVerified: false } };
        },
      },
    },
  },
});
