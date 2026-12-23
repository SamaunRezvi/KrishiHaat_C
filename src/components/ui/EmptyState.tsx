import type { ReactNode } from "react";
import { Sprout } from "lucide-react";

export default function EmptyState({ title, text, action }: { title: ReactNode; text?: ReactNode; action?: ReactNode }) {
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-forest-50 text-forest-600">
        <Sprout className="h-7 w-7" />
      </span>
      <h3 className="mt-4 text-lg font-semibold text-forest-900">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-sm text-muted">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
