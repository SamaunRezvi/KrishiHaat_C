import { auth } from "@/lib/auth";
import { ensureMongo } from "@/lib/mongo";
import { toNextJsHandler } from "better-auth/next-js";

const handler = toNextJsHandler(auth);

// Reconnects first, so one failed connection does not break login until the next deploy.
export async function GET(request: Request) {
  await ensureMongo();
  return handler.GET(request);
}

export async function POST(request: Request) {
  await ensureMongo();
  return handler.POST(request);
}
