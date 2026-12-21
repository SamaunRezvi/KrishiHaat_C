"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import AuthShell from "@/components/auth/AuthShell";
import PasswordInput from "@/components/auth/PasswordInput";
import GoogleButton from "@/components/auth/GoogleButton";
import { signUp } from "@/lib/auth-client";
import { DISTRICTS } from "@/lib/constants";
import { dashboardPath, useCurrentUser } from "@/hooks/useCurrentUser";

const safeNext = (v: string | null) => (v && v.startsWith("/") && !v.startsWith("//") ? v : "");

type Errors = Partial<Record<"name" | "email" | "password" | "phone" | "district" | "farmName", string>>;

export function checkPassword(p: string) {
  if (p.length < 6) return "Use at least 6 characters";
  if (!/[A-Z]/.test(p)) return "Add at least one uppercase letter";
  if (!/[a-z]/.test(p)) return "Add at least one lowercase letter";
  return "";
}

export default function RegisterForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const { user, role, loading } = useCurrentUser();
  const [accountType, setAccountType] = useState<"user" | "operator">("user");
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && user) router.replace(next || dashboardPath(role));
  }, [loading, user, role, next, router]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) || "").trim();
    const found: Errors = {};
    if (v("name").length < 2) found.name = "Enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) found.email = "Enter a valid email address";
    const pw = checkPassword(String(f.get("password") || ""));
    if (pw) found.password = pw;
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(v("phone").replace(/[\s-]/g, ""))) found.phone = "Enter a valid Bangladeshi mobile number";
    if (!v("district")) found.district = "Choose your district";
    if (accountType === "operator" && v("farmName").length < 2) found.farmName = "Enter your farm or group name";
    setErrors(found);
    if (Object.keys(found).length) return;

    setBusy(true);
    const { data, error } = await signUp.email({
      name: v("name"),
      email: v("email"),
      password: String(f.get("password")),
      phone: v("phone"),
      district: v("district"),
      role: accountType,
      ...(accountType === "operator" ? { farmName: v("farmName") } : {}),
    });
    setBusy(false);
    if (error) return void toast.error(error.message || "Could not create the account");
    toast.success("Account created. Welcome to KrishiHaat");
    const finalRole = ((data?.user as { role?: "user" | "operator" } | undefined)?.role || accountType) as "user" | "operator";
    router.replace(next || dashboardPath(finalRole));
    router.refresh();
  }

  return (
    <AuthShell title="Create your account" subtitle="Buy straight from farmers, or list your own harvest.">
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <fieldset>
          <legend className="label">Account type</legend>
          <div className="grid grid-cols-2 gap-3">
            {([["user", "User (Buyer)"], ["operator", "Operator (Farmer group)"]] as const).map(([value, label]) => (
              <label key={value} className={`cursor-pointer rounded-xl border px-3 py-2.5 text-center text-sm font-medium transition ${accountType === value ? "border-forest-600 bg-forest-50 text-forest-700" : "border-line"}`}>
                <input type="radio" name="accountType" value={value} checked={accountType === value} onChange={() => setAccountType(value)} className="sr-only" />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <Field id="name" label="Full name" error={errors.name}><input id="name" name="name" autoComplete="name" className="field" /></Field>
        <Field id="email" label="Email" error={errors.email}><input id="email" name="email" type="email" autoComplete="email" className="field" /></Field>
        <Field id="password" label="Password" error={errors.password}><PasswordInput id="password" name="password" autoComplete="new-password" /><p className="mt-1 text-xs text-muted">At least 6 characters with one uppercase and one lowercase letter.</p></Field>
        <Field id="phone" label="Phone" error={errors.phone}><input id="phone" name="phone" type="tel" autoComplete="tel" className="field" placeholder="01712345678" /></Field>
        <Field id="district" label="District" error={errors.district}>
          <select id="district" name="district" defaultValue="" className="field">
            <option value="" disabled>Select a district</option>
            {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
          </select>
        </Field>
        {accountType === "operator" && (
          <Field id="farmName" label="Farm / Group name" error={errors.farmName}>
            <input id="farmName" name="farmName" className="field" placeholder="Barind Mango Growers" />
          </Field>
        )}
        <button className="btn-primary w-full" disabled={busy}>{busy ? "Creating account..." : "Register"}</button>
      </form>
      <div className="my-5 flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
      </div>
      <GoogleButton next={next || "/dashboard"} />
      <p className="mt-6 text-center text-sm text-muted">
        Already registered? <Link href={`/login${next ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-semibold text-forest-700 hover:underline">Login</Link>
      </p>
    </AuthShell>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      {children}
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}
