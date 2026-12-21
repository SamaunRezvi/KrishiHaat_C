const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

let cached: { token: string; expires: number } | null = null;

async function getToken(): Promise<string | null> {
  if (cached && cached.expires > Date.now() + 30_000) return cached.token;
  const res = await fetch("/api/token", { credentials: "include" });
  if (!res.ok) return null;
  const data = await res.json();
  cached = { token: data.token, expires: Date.now() + data.expiresIn * 1000 };
  return cached.token;
}

export function clearToken() {
  cached = null;
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

type Options = { method?: string; body?: unknown; auth?: boolean };

// One place that attaches the Bearer token and turns failures into readable errors.
export async function api<T = unknown>(path: string, { method = "GET", body, auth = false }: Options = {}): Promise<T> {
  const headers: Record<string, string> = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (auth) {
    const token = await getToken();
    if (!token) throw new ApiError(401, "Please log in again");
    headers.Authorization = `Bearer ${token}`;
  }

  let res: Response;
  try {
    res = await fetch(`${API}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
  } catch {
    throw new ApiError(0, "Cannot reach the server. Check your connection and try again.");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, data.message || "Something went wrong");
  return data as T;
}

export const errorMessage = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong");
