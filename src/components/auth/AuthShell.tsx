import type { ReactNode } from "react";
import Image from "next/image";
import { LeafMark } from "@/components/ui/Logo";

export default function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="container-page grid min-h-[calc(100vh-4rem)] items-center gap-12 py-12 lg:grid-cols-2">
      <div className="relative isolate hidden min-h-[34rem] flex-col justify-end overflow-hidden rounded-3xl bg-forest-900 p-12 text-white shadow-xl lg:flex">
        <Image src="/hero/paddy.jpg" alt="Golden paddy field ready for harvest" fill quality={85} sizes="(min-width:1024px) 45vw, 0px" className="-z-20 object-cover" />
        {/* Keeps the text readable over the bright parts of the photo. */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-900/95 via-forest-900/65 to-forest-900/15" aria-hidden="true" />
        <span className="grid h-20 w-20 place-items-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md">
          <LeafMark className="h-14 w-14" />
        </span>
        <h2 className="mt-6 text-4xl font-semibold leading-tight">Fresh from the field, paid for before the harvest.</h2>
        <p className="mt-4 text-forest-100/90">
          Buyers get traceable produce at a fair price. Farmer groups get demand they can plan around.
        </p>
        <p className="mt-6 text-xs text-white/70">Golden paddy, ready for harvest</p>
      </div>
      <div className="card mx-auto w-full max-w-md p-7 sm:p-9">
        <h1 className="text-3xl font-semibold text-forest-900">{title}</h1>
        <p className="mt-2 text-sm text-muted">{subtitle}</p>
        <div className="mt-7">{children}</div>
      </div>
    </div>
  );
}
