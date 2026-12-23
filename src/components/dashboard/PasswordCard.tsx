"use client";

import { useEffect, useState } from "react";
import { KeyRound } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { checkPassword } from "@/lib/validation";

export default function PasswordCard({ email }: { email: string }) {
  // null while loading; Google-only accounts have no password to change.
  const [hasPassword, setHasPassword] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    let live = true;
    authClient.listAccounts().then(({ data }) => {
      if (live) setHasPassword(Boolean(data?.some((a) => a.providerId === "credential")));
    });
    return () => {
      live = false;
    };
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const current = String(f.get("current") || "");
    const next = String(f.get("next") || "");
    const confirm = String(f.get("confirm") || "");
    const found: Record<string, string> = {};
    if (!current) found.current = "Enter your current password";
    const rule = checkPassword(next);
    if (rule) found.next = rule;
    else if (next === current) found.next = "Choose a password you have not used here";
    if (confirm !== next) found.confirm = "The passwords do not match";
    setErrors(found);
    if (Object.keys(found).length) return;

    setBusy(true);
    const { error } = await authClient.changePassword({ currentPassword: current, newPassword: next, revokeOtherSessions: true });
    setBusy(false);
    if (error) {
      toast.error(error.code === "INVALID_PASSWORD" ? "Your current password is not correct" : error.message || "Could not change the password");
      return;
    }
    form.reset();
    toast.success("Password changed. Other devices have been signed out.");
  }

  return (
    <section id="password" className="card mt-6 max-w-3xl scroll-mt-24 p-5 sm:p-7">
      <h2 className="flex items-center gap-2 text-lg font-semibold text-forest-900">
        <KeyRound className="h-5 w-5" /> Account and password
      </h2>
      <p className="mt-1 text-sm text-muted">Signed in as {email}</p>

      {hasPassword === null ? (
        <div className="mt-5 h-24 animate-pulse rounded-xl bg-forest-500/10" />
      ) : !hasPassword ? (
        <p className="mt-5 rounded-xl bg-forest-500/10 px-4 py-3 text-sm">
          You sign in with Google, so this account has no password. Manage your sign in from your Google account.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-5 grid gap-4 sm:grid-cols-3" noValidate>
          {[
            ["current", "Current password", "current-password"],
            ["next", "New password", "new-password"],
            ["confirm", "Confirm new password", "new-password"],
          ].map(([name, label, auto]) => (
            <div key={name}>
              <label htmlFor={`pw-${name}`} className="label">{label}</label>
              <input id={`pw-${name}`} name={name} type="password" autoComplete={auto} className="field" />
              {errors[name] && <p className="error-text">{errors[name]}</p>}
            </div>
          ))}
          <div className="sm:col-span-3">
            <button className="btn-primary" disabled={busy}>{busy ? "Saving..." : "Change password"}</button>
          </div>
        </form>
      )}
    </section>
  );
}
