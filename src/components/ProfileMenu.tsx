"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Home, LayoutGrid, LogOut, UserPen, UserRound, type LucideIcon } from "lucide-react";
import { Avatar } from "./Navbar";
import { useLang } from "@/i18n/useLang";
import type { Key } from "@/i18n/dictionary";
import { logout as signOutAndGoHome } from "@/lib/logout";
import { dashboardPath } from "@/hooks/useCurrentUser";
import type { Role } from "@/lib/types";

interface Props {
  name: string;
  image?: string | null;
  role: Role;
  // "dashboard" shows the name and role next to the photo and adds a link back home.
  variant?: "navbar" | "dashboard";
}

export default function ProfileMenu({ name, image, role, variant = "navbar" }: Props) {
  const { t } = useLang();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function logout() {
    setOpen(false);
    signOutAndGoHome(router);
  }

  const roleLabel = t(`role.${role}` as Key);
  const items: { href: string; icon: LucideIcon; key: Key }[] = [
    { href: dashboardPath(role), icon: LayoutGrid, key: "nav.dashboard" },
    { href: "/dashboard/profile", icon: UserPen, key: "menu.profile" },
    { href: "/dashboard/profile#password", icon: UserRound, key: "menu.account" },
    ...(variant === "dashboard" ? [{ href: "/", icon: Home, key: "menu.home" as Key }] : []),
  ];
  const badge = "inline-flex rounded-full bg-forest-500/15 px-2.5 py-0.5 text-xs font-medium text-forest-800";

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={t("menu.open")}
        aria-haspopup="menu"
        aria-expanded={open}
        className={
          variant === "dashboard"
            ? "flex items-center gap-3 rounded-2xl p-1 transition hover:bg-forest-500/10 sm:py-1.5 sm:pl-3 sm:pr-2"
            : "block rounded-full"
        }
      >
        {variant === "dashboard" && (
          <span className="hidden text-right sm:block">
            <span className="block max-w-40 truncate text-sm font-semibold leading-tight text-forest-900">{name}</span>
            <span className={`${badge} mt-1`}>{roleLabel}</span>
          </span>
        )}
        <span className="block h-10 w-10 overflow-hidden rounded-full border-2 border-forest-500">
          <Avatar name={name} image={image} />
        </span>
        {variant === "dashboard" && (
          <ChevronDown className={`hidden h-4 w-4 text-muted transition sm:block ${open ? "rotate-180" : ""}`} />
        )}
      </button>

      {open && (
        <div role="menu" className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-line bg-paper shadow-xl">
          <div className="px-4 py-4">
            <p className="truncate font-semibold text-forest-900">{name}</p>
            <span className={`${badge} mt-2`}>{roleLabel}</span>
          </div>
          <div className="border-t border-line p-2">
            {items.map(({ href, icon: Icon, key }) => (
              <Link
                key={key}
                href={href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition hover:bg-forest-500/15 focus-visible:bg-forest-500/15 focus-visible:outline-none"
              >
                <Icon className="h-[18px] w-[18px]" /> {t(key)}
              </Link>
            ))}
          </div>
          <div className="border-t border-line p-2">
            <button
              onClick={logout}
              role="menuitem"
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-600 transition [.dark_&]:text-red-400 hover:bg-red-500/10 focus-visible:bg-red-500/10 focus-visible:outline-none"
            >
              <LogOut className="h-[18px] w-[18px]" /> {t("menu.signout")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
