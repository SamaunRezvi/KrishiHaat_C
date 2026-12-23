"use client";

import Link from "next/link";
import { Home, Menu } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import NotificationBell from "@/components/NotificationBell";
import ProfileMenu from "@/components/ProfileMenu";
import type { Role } from "@/lib/types";

interface Props {
  name: string;
  image?: string | null;
  role: Role;
  onMenu: () => void;
}

export default function Topbar({ name, image, role, onMenu }: Props) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-paper/95 px-4 backdrop-blur sm:px-6">
      <div className="flex items-center gap-3">
        <button onClick={onMenu} className="rounded-lg p-2 lg:hidden" aria-label="Open menu"><Menu className="h-6 w-6" /></button>
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-forest-700 hover:underline">
          <Home className="h-4 w-4" /> <span className="hidden sm:inline">Back to Home</span>
        </Link>
      </div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <NotificationBell key={name + role} />
                <ProfileMenu name={name} image={image} role={role} variant="dashboard" />
      </div>
    </header>
  );
}
