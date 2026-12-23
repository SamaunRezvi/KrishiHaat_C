import jwt from "jsonwebtoken";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { ensureMongo } from "@/lib/mongo";

// Gives the logged-in browser a short lived token for the Express API.
export async function GET() {
  await ensureMongo();
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return Response.json({ message: "Not logged in" }, { status: 401 });
  const token = jwt.sign({ email: session.user.email }, process.env.JWT_SECRET as string, {
    expiresIn: "1h",
  });
  return Response.json({ token, expiresIn: 3600 });
}
