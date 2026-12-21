"use client";

import { useSession } from "@/lib/auth-client";
import type { Role } from "@/lib/types";

// Thin wrapper so every component reads the role and flags the same way.
export function useCurrentUser() {
  const { data, isPending, refetch } = useSession();
  const user = data?.user as
    | (NonNullable<typeof data>["user"] & {
        role?: Role;
        phone?: string;
        district?: string;
        address?: string;
        farmName?: string;
        isVerified?: boolean;
      })
    | undefined;
  return {
    user,
    role: (user?.role || "user") as Role,
    loading: isPending,
    loggedIn: Boolean(user),
    refetch,
  };
}

export const dashboardPath = (role: Role) => `/dashboard/${role}`;
