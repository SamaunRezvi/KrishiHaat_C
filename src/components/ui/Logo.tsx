import Link from "next/link";

// A small static file is lighter than next/image for a 40px mark shown on every page.
export function LeafMark({ className = "h-10 w-10" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/logo-mark.webp" alt="" width={48} height={48} decoding="async" className={`${className} shrink-0 object-contain drop-shadow-sm`} />;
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
