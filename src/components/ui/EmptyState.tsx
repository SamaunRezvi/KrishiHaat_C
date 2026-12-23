import type { ReactNode } from "react";
import Image from "next/image";

export default function EmptyState({ title, text, action }: { title: ReactNode; text?: ReactNode; action?: ReactNode }) {
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      <span className="relative h-16 w-16 overflow-hidden rounded-full ring-4 ring-forest-50">
        <Image src="/crops/rice.jpg" alt="" fill sizes="64px" className="object-cover" />
      </span>
      <h3 className="mt-4 text-lg font-semibold text-forest-900">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-sm text-muted">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
