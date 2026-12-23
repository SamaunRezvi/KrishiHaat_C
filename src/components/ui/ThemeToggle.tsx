"use client";

import { useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useLang } from "@/i18n/useLang";

const subscribe = (cb: () => void) => {
  window.addEventListener("theme-change", cb);
  return () => window.removeEventListener("theme-change", cb);
};
const read = () => document.documentElement.classList.contains("dark");

// Same bordered pill as the language button, in the forest and mango colours of the site.
export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, read, () => false);
  const { t } = useLang();

  function toggle() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    window.dispatchEvent(new Event("theme-change"));
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={t("theme.dark")}
      title={dark ? t("theme.toLight") : t("theme.toDark")}
      onClick={toggle}
      className="relative inline-flex h-10 shrink-0 items-center gap-0.5 rounded-xl border border-line p-1 transition hover:bg-forest-500/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600"
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 34 }}
        className={`absolute top-1 h-8 w-8 rounded-lg shadow-sm ${dark ? "left-[calc(100%-2.25rem)] bg-forest-600" : "left-1 bg-mango-400"}`}
        aria-hidden="true"
      />
      <span className={`relative z-10 grid h-8 w-8 place-items-center transition-colors ${dark ? "text-muted" : "text-forest-900"}`}>
        <Sun className="h-4 w-4" />
      </span>
      <span className={`relative z-10 grid h-8 w-8 place-items-center transition-colors ${dark ? "text-white" : "text-muted"}`}>
        <Moon className="h-4 w-4" />
      </span>
    </button>
  );
}
