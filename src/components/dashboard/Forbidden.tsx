import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { dashboardPath } from "@/hooks/useCurrentUser";
import type { Role } from "@/lib/types";

export default function Forbidden({ role }: { role: Role }) {
  return (
    <div className="grid min-h-[60vh] place-items-center text-center">
      <div>
        <ShieldAlert className="mx-auto h-14 w-14 text-clay-500" />
        <h1 className="mt-4 text-3xl font-semibold text-forest-900">403 Forbidden</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted">Your account does not have access to this page.</p>
        <Link href={dashboardPath(role)} className="btn-primary mt-6">Go to my dashboard</Link>
      </div>
    </div>
  );
}
