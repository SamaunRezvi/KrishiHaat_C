// Only same-site paths are accepted, so a crafted ?next= cannot send people to another domain.
export const safeNext = (v: string | null) => (v && v.startsWith("/") && !v.startsWith("//") ? v : "");

export function checkPassword(p: string) {
  if (p.length < 6) return "Use at least 6 characters";
  if (!/[A-Z]/.test(p)) return "Add at least one uppercase letter";
  if (!/[a-z]/.test(p)) return "Add at least one lowercase letter";
  return "";
}
