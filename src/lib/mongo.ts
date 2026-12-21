import { MongoClient } from "mongodb";

// Reused across hot reloads and serverless invocations.
const globalForMongo = globalThis as unknown as { _mongo?: MongoClient };

export const mongoClient =
  globalForMongo._mongo ?? new MongoClient(process.env.MONGODB_URI as string);
if (process.env.NODE_ENV !== "production") globalForMongo._mongo = mongoClient;

export const db = mongoClient.db();
