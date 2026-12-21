"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronsLeft, ChevronsRight, X } from "lucide-react";
import Logo, { LeafMark } from "@/components/ui/Logo";
import { MENU } from "./menu";
import type { Role } from "@/lib/types";

interface Props {
  role: Role;
  collapsed: boolean;
  mobileOpen: boolean;
  onToggle: () => void;
  onCloseMobile: () => void;
}

export default function Sidebar({ role, collapsed, mobileOpen, onToggle, onCloseMobile }: Props) {
  const pathname = usePathname();
  const items = MENU[role];
  // Overview links must match exactly, other links match their sub pages too.
  const isActive = (href: string) => (href.split("/").length <= 3 ? pathname === href : pathname.startsWith(href));

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 z-40 bg-forest-900/50 lg:hidden" onClick={onCloseMobile} />}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-forest-900 text-forest-100 transition-all duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } ${collapsed ? "lg:w-20" : "lg:w-64"} w-64`}
      >
        <div className="flex h-16 items-center justify-between border-b border-forest-700 px-4">
          {collapsed ? <span className="mx-auto hidden lg:block"><LeafMark /></span> : null}
          <span className={collapsed ? "lg:hidden" : ""}><Logo light /></span>
          <button onClick={onCloseMobile} className="lg:hidden" aria-label="Close menu"><X className="h-5 w-5" /></button>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Dashboard">
          {items.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              title={label}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                isActive(href) ? "bg-mango-500 text-forest-900" : "hover:bg-forest-700"
              } ${collapsed ? "lg:justify-center" : ""}`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span className={collapsed ? "lg:hidden" : ""}>{label}</span>
            </Link>
          ))}
        </nav>
        <button onClick={onToggle} className="hidden items-center justify-center gap-2 border-t border-forest-700 py-4 text-sm hover:bg-forest-700 lg:flex" aria-label="Collapse sidebar">
          {collapsed ? <ChevronsRight className="h-5 w-5" /> : <><ChevronsLeft className="h-5 w-5" /> Collapse</>}
        </button>
      </aside>
    </>
  );
}
