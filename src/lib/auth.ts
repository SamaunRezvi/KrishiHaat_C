import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { db } from "./mongo";
import { pickSignupRole } from "./signupRole";

// Vercel exposes its own hostnames, so the deployed site is trusted without extra setup.
const vercelHosts = [process.env.VERCEL_PROJECT_PRODUCTION_URL, process.env.VERCEL_URL]
  .filter(Boolean)
  .map((host) => `https://${host}`);

const trustedOrigins = [
  ...(process.env.TRUSTED_ORIGINS || process.env.BETTER_AUTH_URL || "http://localhost:3000").split(","),
  ...vercelHosts,
]
  .map((o) => o.trim())
  .filter(Boolean);

const googleReady = process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET;

export const auth = betterAuth({
  database: mongodbAdapter(db),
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
        before: async (user, ctx) => {
          const cookie = ctx?.headers?.get("cookie") ?? ctx?.request?.headers.get("cookie");
          const role = pickSignupRole((user as { role?: string }).role, ctx?.path, cookie);
          return { data: { ...user, role, isVerified: false } };
        },
      },
    },
  },
});
