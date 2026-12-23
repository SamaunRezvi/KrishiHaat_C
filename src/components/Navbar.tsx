"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import { toast } from "sonner";
import Logo from "./ui/Logo";
import ThemeToggle from "./ui/ThemeToggle";
import LanguageToggle from "./ui/LanguageToggle";
import NotificationBell from "./NotificationBell";
import { useLang } from "@/i18n/useLang";
import type { Key } from "@/i18n/dictionary";
import { signOut } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import { dashboardPath, useCurrentUser } from "@/hooks/useCurrentUser";

const LINKS: { href: string; key: Key }[] = [
  { href: "/", key: "nav.home" },
  { href: "/batches", key: "nav.batches" },
  { href: "/assistant", key: "nav.assistant" },
  { href: "/about", key: "nav.about" },
];

const ROLE_LABEL = { user: "User", operator: "Operator", admin: "Admin" } as const;

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, role, loading } = useCurrentUser();
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setMenu(false);
  }

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  async function logout() {
    await signOut();
    clearToken();
    toast.success("You are logged out");
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active(l.href) ? "bg-forest-100 text-forest-700" : "text-ink hover:bg-forest-50"
              }`}
            >
              {t(l.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle />
          <ThemeToggle />
          {loading ? (
            <div className="h-10 w-24 animate-pulse rounded-full bg-forest-100" />
          ) : user ? (
            <>
            <NotificationBell key={user.email} />
            <div className="relative" ref={menuRef}>
              <button onClick={() => setMenu((v) => !v)} aria-label="Open profile menu" className="block h-10 w-10 overflow-hidden rounded-full border-2 border-forest-500">
                <Avatar name={user.name} image={user.image} />
              </button>
              {menu && (
                <div className="card absolute right-0 mt-3 w-64 p-2 shadow-lg">
                  <div className="px-3 py-3">
                    <p className="truncate font-semibold text-forest-900">{user.name}</p>
                    <p className="truncate text-xs text-muted">{user.email}</p>
                    <span className="mt-2 inline-flex rounded-full bg-mango-100 px-2.5 py-1 text-xs font-semibold text-mango-600">
                      {ROLE_LABEL[role]}
                    </span>
                  </div>
                  <Link href={dashboardPath(role)} className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm hover:bg-forest-50">
                    <LayoutDashboard className="h-4 w-4" /> {t("nav.dashboard")}
                  </Link>
                  <button onClick={logout} className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-clay-500 hover:bg-red-50">
                    <LogOut className="h-4 w-4" /> {t("nav.logout")}
                  </button>
                </div>
              )}
            </div>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-outline">{t("nav.login")}</Link>
              <Link href="/register" className="btn-primary">{t("nav.register")}</Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-1 lg:hidden"><LanguageToggle /><ThemeToggle />{user && <NotificationBell key={user.email} />}
        <button className="rounded-lg p-2" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button></div>
      </div>

      {open && (
        <div className="border-t border-line bg-paper lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-4" aria-label="Mobile">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={`rounded-xl px-4 py-3 text-sm font-medium ${active(l.href) ? "bg-forest-100 text-forest-700" : ""}`}>
                {t(l.key)}
              </Link>
            ))}
            <div className="mt-2 border-t border-line pt-3">
              {user ? (
                <>
                  <div className="flex items-center gap-3 px-4 py-2">
                    <span className="block h-10 w-10 overflow-hidden rounded-full"><Avatar name={user.name} image={user.image} /></span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{user.name}</p>
                      <p className="text-xs text-muted">{ROLE_LABEL[role]}</p>
                    </div>
                  </div>
                  <Link href={dashboardPath(role)} className="block rounded-xl px-4 py-3 text-sm">Dashboard</Link>
                  <button onClick={logout} className="block w-full rounded-xl px-4 py-3 text-left text-sm text-clay-500">Logout</button>
                </>
              ) : (
                <div className="flex gap-3 px-1">
                  <Link href="/login" className="btn-outline flex-1">{t("nav.login")}</Link>
                  <Link href="/register" className="btn-primary flex-1">{t("nav.register")}</Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Avatar({ name, image }: { name?: string; image?: string | null }) {
  if (image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={image} alt={name || "Profile"} className="h-full w-full object-cover" referrerPolicy="no-referrer" />;
  }
  return (
    <span className="grid h-full w-full place-items-center bg-forest-600 text-sm font-semibold text-white">
      {(name || "?").charAt(0).toUpperCase()}
    </span>
  );
}
