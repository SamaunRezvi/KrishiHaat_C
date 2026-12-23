import { MongoClient } from "mongodb";

// The Vercel Atlas integration names the variable STORAGE_MONGODB_URI. The local fallback
// only lets the build run before a database is attached.
const uri = process.env.MONGODB_URI || process.env.STORAGE_MONGODB_URI || "mongodb://127.0.0.1:27017/krishihaat";

// Reused across hot reloads and serverless invocations.
const globalForMongo = globalThis as unknown as { _mongo?: MongoClient };

// Fail a stuck request in 10s instead of the driver's 30s, well inside the function time limit.
export const mongoClient = globalForMongo._mongo ?? new MongoClient(uri, { serverSelectionTimeoutMS: 10_000 });
if (process.env.NODE_ENV !== "production") globalForMongo._mongo = mongoClient;

export const db = mongoClient.db(process.env.MONGODB_DB || "krishihaat");

// If the first connect fails (a network blip or an Atlas failover), the driver keeps the closed
// connection and every later query fails with "Topology is closed" until the function restarts.
// connect() returns at once when the link is healthy and opens a fresh one when it is closed.
export async function ensureMongo() {
  try {
    await mongoClient.connect();
  } catch (error) {
    // The request goes on and reports its own error; the next request tries to connect again.
    console.error("MongoDB connect failed", error instanceof Error ? error.message : error);
  }
}
