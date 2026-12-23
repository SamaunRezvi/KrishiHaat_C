import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "./ui/Logo";
import T from "@/i18n/T";
import { CATEGORIES } from "@/lib/constants";

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-1 .4-1.7 1.8-1.7h1.6V3.8c-.3 0-1.3-.2-2.4-.2-2.5 0-4.1 1.5-4.1 4.2v2.7H7.6v3.3h2.8V22h3.1Z" />
    </svg>
  );
}
function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.1c.5-1 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6V21h-4v-5c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6V21h-4V9.75Z" />
    </svg>
  );
}

const SOCIAL = [
  { label: "X", href: "https://x.com", icon: <XIcon /> },
  { label: "Facebook", href: "https://facebook.com", icon: <FacebookIcon /> },
  { label: "LinkedIn", href: "https://linkedin.com", icon: <LinkedinIcon /> },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-forest-900 text-forest-100">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm text-forest-100/80">
            Pre-order the season&apos;s harvest straight from verified farmer groups. Fair price for the farmer, fresh produce for you.
          </p>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-mango-400"><T k="footer.links" /></h2>
          <ul className="mt-4 space-y-2 text-sm">
            {[["/", "Home"], ["/batches", "Harvest Batches"], ["/assistant", "AI Assistant"], ["/about", "How it works"], ["/register", "Sell your harvest"]].map(([href, label]) => (
              <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-mango-400"><T k="footer.categories" /></h2>
          <ul className="mt-4 space-y-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c}><Link href={`/batches?category=${encodeURIComponent(c)}`} className="hover:text-white">{c}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider text-mango-400"><T k="footer.contact" /></h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0" /> <a href="mailto:samaunrezvi9@gmail.com" className="break-all hover:text-white">samaunrezvi9@gmail.com</a></li>
            <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0" /> <a href="tel:+8801722366777" className="hover:text-white">+880 1722 366777</a></li>
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" /> Dhaka, Bangladesh</li>
          </ul>
          <div className="mt-5 flex gap-3">
            {SOCIAL.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-9 w-9 place-items-center rounded-full bg-forest-700 hover:bg-mango-500 hover:text-forest-900">
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-forest-700">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-forest-100/70 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} KrishiHaat. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
