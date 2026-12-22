import { MongoClient } from "mongodb";

// The Vercel Atlas integration names the variable STORAGE_MONGODB_URI. The local fallback
// only lets the build run before a database is attached.
const uri = process.env.MONGODB_URI || process.env.STORAGE_MONGODB_URI || "mongodb://127.0.0.1:27017/krishihaat";

// Reused across hot reloads and serverless invocations.
const globalForMongo = globalThis as unknown as { _mongo?: MongoClient };

export const mongoClient =
  globalForMongo._mongo ?? new MongoClient(uri);
if (process.env.NODE_ENV !== "production") globalForMongo._mongo = mongoClient;

export const db = mongoClient.db(process.env.MONGODB_DB || "krishihaat");
