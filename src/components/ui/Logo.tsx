import Link from "next/link";

// The mark is a static file so several logos on one page do not share gradient ids.
export function LeafMark({ className = "h-9 w-9" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/logo-mark.svg" alt="" width={48} height={48} className={`${className} shrink-0 drop-shadow-sm`} />;
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="KrishiHaat home">
      <LeafMark />
      <span className={`font-display text-[1.35rem] font-bold tracking-tight ${light ? "text-white" : "text-forest-900"}`}>
        Krishi<span className="bg-gradient-to-br from-[#f5c451] to-[#d98a12] bg-clip-text text-transparent">Haat</span>
      </span>
    </Link>
  );
}
