import type { ReactNode } from "react";
import { Sprout } from "lucide-react";

export default function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="container-page grid min-h-[calc(100vh-4rem)] items-center gap-12 py-12 lg:grid-cols-2">
      <div className="hidden rounded-3xl bg-forest-900 p-12 text-white lg:block">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-mango-500 text-forest-900"><Sprout className="h-7 w-7" /></span>
        <h2 className="mt-8 text-4xl font-semibold leading-tight">Fresh from the field, paid for before the harvest.</h2>
        <p className="mt-4 text-forest-100/85">
          Buyers get traceable produce at a fair price. Farmer groups get demand they can plan around.
        </p>
      </div>
      <div className="card mx-auto w-full max-w-md p-7 sm:p-9">
        <h1 className="text-3xl font-semibold text-forest-900">{title}</h1>
        <p className="mt-2 text-sm text-muted">{subtitle}</p>
        <div className="mt-7">{children}</div>
      </div>
    </div>
  );
}
