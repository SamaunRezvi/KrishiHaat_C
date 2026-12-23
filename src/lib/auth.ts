import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { ObjectId } from "mongodb";
import { db } from "./mongo";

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
        before: async (user) => {
          // Only "user" or "operator" can be picked at sign up. Anything else becomes "user".
          const role = (user as { role?: string }).role === "operator" ? "operator" : "user";
          return { data: { ...user, role, isVerified: false } };
        },
        after: async (user) => {
          if ((user as { role?: string }).role !== "operator") return;
          const farm = (user as { farmName?: string }).farmName;
          const notice = {
            _id: new ObjectId(),
            type: "operator_signup",
            title: "New operator waiting for verification",
            message: `${user.name}${farm ? ` (${farm})` : ""} registered as a farmer group. Check and verify the account.`,
            link: "/dashboard/admin/users",
            read: false,
            createdAt: new Date(),
          };
          try {
            // Same shape and 50 item cap as the API server's notices.
            await db.collection("user").updateMany({ role: "admin" }, { $push: { notifications: { $each: [notice], $position: 0, $slice: 50 } } } as never);
          } catch (err) {
            console.error("operator signup notice not saved", err instanceof Error ? err.message : err);
          }
        },
      },
    },
  },
});
