"use client";

import { useEffect, useState } from "react";
import { isSigningOut } from "@/lib/logout";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import Forbidden from "@/components/dashboard/Forbidden";
import AssistantWidget from "@/components/assistant/AssistantWidget";
import { Skeleton } from "@/components/ui/Skeleton";
import { dashboardPath, useCurrentUser } from "@/hooks/useCurrentUser";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, role, loading, refetch } = useCurrentUser();
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobile(false);
  }

  // Pick up changes made elsewhere, like an admin verifying this operator.
  useEffect(() => {
    refetch();
  }, [pathname, refetch]);

  useEffect(() => {
    if (loading) return;
    if (!user) {
      if (!isSigningOut()) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    } else if (pathname === "/dashboard") router.replace(dashboardPath(role));
  }, [loading, user, role, pathname, router]);

  if (loading || !user) {
    return (
      <div className="space-y-4 p-8">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  // /dashboard/<role>/... is only for that role. /dashboard/profile is for everyone.
  const area = pathname.split("/")[2];
  const allowed = !["user", "operator", "admin"].includes(area) || area === role;

  return (
    <div className="flex min-h-screen bg-paper">
      <Sidebar role={role} collapsed={collapsed} mobileOpen={mobile} onToggle={() => setCollapsed((v) => !v)} onCloseMobile={() => setMobile(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar name={user.name} image={user.image} role={role} onMenu={() => setMobile(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{allowed ? children : <Forbidden role={role} />}</main>
      </div>
      <AssistantWidget />
    </div>
  );
}
