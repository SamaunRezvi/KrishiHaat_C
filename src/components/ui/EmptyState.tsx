import type { ReactNode } from "react";
import { LeafMark } from "@/components/ui/Logo";

export default function EmptyState({ title, text, action }: { title: ReactNode; text?: ReactNode; action?: ReactNode }) {
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      <LeafMark className="h-16 w-16 opacity-90" />
      <h3 className="mt-4 text-lg font-semibold text-forest-900">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-sm text-muted">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
