import Link from "next/link";
import { LeafMark } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-paper px-4 text-center">
      <div>
        <svg viewBox="0 0 240 140" className="mx-auto h-40 w-64" aria-hidden="true">
          <path d="M0 120c40-30 80-30 120-10s80 20 120-10v40H0Z" fill="#d6eadb" />
          <path d="M20 125c50-25 90-20 130-5s60 5 70-5v25H20Z" fill="#2f7d4f" opacity=".5" />
          <g stroke="#256a42" strokeWidth="3" strokeLinecap="round">
            <path d="M70 118V62" /><path d="M120 112V44" /><path d="M170 118V70" />
          </g>
          <path d="M70 62c-14-2-20-12-20-22 14 2 20 10 20 22Z" fill="#f5b53f" />
          <path d="M120 44c-16-2-24-14-24-26 16 2 24 12 24 26Z" fill="#e89a16" />
          <path d="M170 70c-12-2-18-10-18-20 12 2 18 8 18 20Z" fill="#f5b53f" />
        </svg>
        <div className="mt-6 flex items-center justify-center gap-2"><LeafMark className="h-7 w-7" /></div>
        <h1 className="mt-4 text-5xl font-semibold text-forest-900">404</h1>
        <p className="mt-3 text-lg font-medium text-forest-900">This field is empty</p>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted">The page you are looking for was never planted, or the harvest has moved.</p>
        <Link href="/" className="btn-primary mt-7">Back to Home</Link>
      </div>
    </div>
  );
}
