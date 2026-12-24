"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useLang } from "@/i18n/useLang";

const subscribe = (cb: () => void) => {
  window.addEventListener("theme-change", cb);
  return () => window.removeEventListener("theme-change", cb);
};
const read = () => document.documentElement.classList.contains("dark");

// A square bordered pill that matches the language button: just the Sun or Moon
// icon, swapped with a small rotate and fade. No label, so it stays clean.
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
      aria-label={dark ? t("theme.toLight") : t("theme.toDark")}
      title={dark ? t("theme.toLight") : t("theme.toDark")}
      onClick={toggle}
      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line text-forest-900 transition hover:bg-forest-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600"
    >
      <span className="relative grid h-[18px] w-[18px] place-items-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={dark ? "moon" : "sun"}
            initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 grid place-items-center"
          >
            {dark ? <Moon className="h-[18px] w-[18px] text-mango-400" /> : <Sun className="h-[18px] w-[18px] text-mango-500" />}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}
