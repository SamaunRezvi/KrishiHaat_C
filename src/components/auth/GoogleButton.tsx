"use client";

import { useState } from "react";
import { toast } from "sonner";
import { signIn } from "@/lib/auth-client";
import { SIGNUP_ROLE_COOKIE, type SignupRole } from "@/lib/signupRole";

// On the register page `role` is the chosen account type; on the login page a new Google account is a buyer.
export default function GoogleButton({ next, role = "user" }: { next: string; role?: SignupRole }) {
  const [busy, setBusy] = useState(false);

  async function go() {
    setBusy(true);
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${SIGNUP_ROLE_COOKIE}=${role}; Max-Age=600; Path=/; SameSite=Lax${secure}`;
    const { error } = await signIn.social({ provider: "google", callbackURL: next });
    if (error) {
      toast.error(error.message || "Google login is not available right now");
      setBusy(false);
    }
  }

  return (
    <button type="button" onClick={go} disabled={busy} className="btn-outline w-full border-line text-ink hover:bg-paper">
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.7h3.5c2.1-1.9 3.3-4.7 3.3-8Z" />
        <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.5-2.7c-1 .7-2.2 1.1-3.8 1.1-2.9 0-5.4-2-6.3-4.6H2.1v2.8A11 11 0 0 0 12 23Z" />
        <path fill="#FBBC05" d="M5.7 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8l3.6-2.8Z" />
        <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.1-3.1A11 11 0 0 0 2.1 7.1l3.6 2.8C6.6 7.400 9.100 5.400 12 5.400Z" />
      </svg>
      {busy ? "Redirecting..." : "Continue with Google"}
    </button>
  );
}
