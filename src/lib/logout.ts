import { toast } from "sonner";
import { signOut } from "./auth-client";
import { clearToken } from "./api";

let signingOut = false;

// Private layouts check this so a sign out goes home instead of bouncing to the login page.
export const isSigningOut = () => signingOut;

export async function logout(router: { replace: (href: string) => void; refresh: () => void }) {
  signingOut = true;
  try {
    await signOut();
    clearToken();
    toast.success("You are logged out");
    router.replace("/");
    router.refresh();
  } finally {
    // Leave the flag on until the home page has taken over.
    setTimeout(() => (signingOut = false), 1500);
  }
}
