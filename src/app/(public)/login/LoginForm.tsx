"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import AuthShell from "@/components/auth/AuthShell";
import PasswordInput from "@/components/auth/PasswordInput";
import GoogleButton from "@/components/auth/GoogleButton";
import { signIn } from "@/lib/auth-client";
import { dashboardPath, useCurrentUser } from "@/hooks/useCurrentUser";
import type { Role } from "@/lib/types";

// Only same-site paths are accepted as the return address.
const safeNext = (v: string | null) => (v && v.startsWith("/") && !v.startsWith("//") ? v : "");

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const { user, role, loading } = useCurrentUser();
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  useEffect(() => {
    if (!loading && user) router.replace(next || dashboardPath(role));
  }, [loading, user, role, next, router]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") || "").trim();
    const password = String(form.get("password") || "");
    const found: typeof errors = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) found.email = "Enter a valid email address";
    if (!password) found.password = "Enter your password";
    setErrors(found);
    if (Object.keys(found).length) return;

    setBusy(true);
    const { data, error } = await signIn.email({ email, password });
    setBusy(false);
    if (error) return void toast.error(error.message || "Wrong email or password");
    toast.success("Welcome back");
    const userRole = ((data?.user as { role?: Role } | undefined)?.role || "user") as Role;
    router.replace(next || dashboardPath(userRole));
    router.refresh();
  }

  return (
    <AuthShell title="Welcome back" subtitle="Log in to order harvests or manage your batches.">
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" className="field" placeholder="Your email address" />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="password" className="label">Password</label>
          <PasswordInput id="password" name="password" autoComplete="current-password" />
          {errors.password && <p className="error-text">{errors.password}</p>}
        </div>
        <button className="btn-primary w-full" disabled={busy}>{busy ? "Logging in..." : "Login"}</button>
      </form>
      <div className="my-5 flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
      </div>
      <GoogleButton next={next || "/dashboard"} />
      <p className="mt-6 text-center text-sm text-muted">
        New to KrishiHaat? <Link href={`/register${next ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-semibold text-forest-700 hover:underline">Create an account</Link>
      </p>
    </AuthShell>
  );
}
