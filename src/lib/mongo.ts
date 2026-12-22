import { MongoClient } from "mongodb";

// The local fallback only lets the build run before a database is attached.
// Reused across hot reloads and serverless invocations.
const globalForMongo = globalThis as unknown as { _mongo?: MongoClient };

export const mongoClient =
  globalForMongo._mongo ?? new MongoClient(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/krishihaat");
if (process.env.NODE_ENV !== "production") globalForMongo._mongo = mongoClient;

export const db = mongoClient.db();
