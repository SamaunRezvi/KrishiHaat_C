"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Home, LogOut, Menu } from "lucide-react";
import { toast } from "sonner";
import ThemeToggle from "@/components/ui/ThemeToggle";
import NotificationBell from "@/components/NotificationBell";
import { Avatar } from "@/components/Navbar";
import { signOut } from "@/lib/auth-client";
import { clearToken } from "@/lib/api";
import type { Role } from "@/lib/types";

const LABEL = { user: "User", operator: "Operator", admin: "Admin" } as const;

interface Props {
  name: string;
  image?: string | null;
  role: Role;
  onMenu: () => void;
}

export default function Topbar({ name, image, role, onMenu }: Props) {
  const router = useRouter();

  async function logout() {
    await signOut();
    clearToken();
    toast.success("You are logged out");
    router.push("/");
    router.refresh();
  }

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
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold leading-tight text-forest-900">{name}</p>
          <span className="text-xs font-medium text-mango-600">{LABEL[role]}</span>
        </div>
        <span className="block h-10 w-10 overflow-hidden rounded-full border-2 border-forest-500"><Avatar name={name} image={image} /></span>
        <button onClick={logout} className="rounded-lg p-2 text-clay-500 hover:bg-red-50" aria-label="Logout" title="Logout"><LogOut className="h-5 w-5" /></button>
      </div>
    </header>
  );
}
