import Link from "next/link";

export function LeafMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#256a42" />
      <path d="M8 21c0-7 5-12 15-12 0 8-4 14-11 14-1.6 0-3-.4-4-1.2Z" fill="#f5b53f" />
      <path d="M9 23c3-5 6-8 11-11" stroke="#12301f" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="KrishiHaat home">
      <LeafMark />
      <span className={`font-display text-xl font-semibold ${light ? "text-white" : "text-forest-900"}`}>
        Krishi<span className={light ? "text-mango-400" : "text-mango-600"}>Haat</span>
      </span>
    </Link>
  );
}
