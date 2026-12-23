"use client";

import { useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { Moon, Sun } from "lucide-react";

const subscribe = (cb: () => void) => {
  window.addEventListener("theme-change", cb);
  return () => window.removeEventListener("theme-change", cb);
};
const read = () => document.documentElement.classList.contains("dark");

export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, read, () => false);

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
      aria-label="Dark mode"
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
      className={`relative inline-flex h-8 w-[3.75rem] shrink-0 items-center overflow-hidden rounded-full p-1 shadow-inner ring-1 transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600 ${
        dark ? "bg-gradient-to-r from-[#0b1d33] to-[#1c2f52] ring-white/15" : "bg-gradient-to-r from-[#ffe7a8] to-[#8fd3ff] ring-black/10"
      }`}
    >
      {/* Small stars that show only at night. */}
      <span className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${dark ? "opacity-100" : "opacity-0"}`} aria-hidden="true">
        <span className="absolute left-2 top-1.5 h-0.5 w-0.5 rounded-full bg-white" />
        <span className="absolute left-4 top-4 h-1 w-1 rounded-full bg-white/80" />
        <span className="absolute left-6 top-2 h-0.5 w-0.5 rounded-full bg-white/70" />
      </span>
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
        className={`relative z-10 grid h-6 w-6 place-items-center rounded-full shadow-md ${dark ? "ml-auto bg-[#e8eefc] text-[#1c2f52]" : "bg-white text-mango-600"}`}
      >
        <motion.span key={dark ? "moon" : "sun"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.35 }} className="grid place-items-center">
          {dark ? <Moon className="h-3.5 w-3.5" fill="currentColor" /> : <Sun className="h-3.5 w-3.5" />}
        </motion.span>
      </motion.span>
    </button>
  );
}
