import type { LucideIcon } from "lucide-react";

export default function StatCard({ label, value, hint, icon: Icon }: { label: string; value: string | number; hint?: string; icon: LucideIcon }) {
  return (
    <div className="card flex items-start justify-between gap-3 p-5">
      <div className="min-w-0">
        <p className="text-sm text-muted">{label}</p>
        <p className="mt-2 truncate text-2xl font-bold text-forest-900">{value}</p>
        {hint && <p className="mt-1 text-xs text-mango-600">{hint}</p>}
      </div>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest-50 text-forest-600"><Icon className="h-5 w-5" /></span>
    </div>
  );
}
