export type SignupRole = "user" | "operator";

// The register page stores the chosen account type here just before it sends the visitor to Google,
// because the Google callback carries no form data of its own.
export const SIGNUP_ROLE_COOKIE = "kh_signup_role";

const fromCookie = (cookieHeader: string | null | undefined): SignupRole => {
  const match = cookieHeader?.match(new RegExp(`(?:^|;\\s*)${SIGNUP_ROLE_COOKIE}=(user|operator)(?:;|$)`));
  return match?.[1] === "operator" ? "operator" : "user";
};

// Only "user" or "operator" can be picked at sign up. Anything else, admin included, becomes "user".
export function pickSignupRole(bodyRole: unknown, path: string | undefined, cookieHeader: string | null | undefined): SignupRole {
  if (path?.startsWith("/callback")) return fromCookie(cookieHeader);
  return bodyRole === "operator" ? "operator" : "user";
}
