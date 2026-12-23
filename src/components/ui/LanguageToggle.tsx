"use client";

import { Languages } from "lucide-react";
import { useLang } from "@/i18n/useLang";

export default function LanguageToggle() {
  const { lang, setLang } = useLang();
  const next = lang === "en" ? "bn" : "en";
  return (
    <button
      onClick={() => setLang(next)}
      aria-label={lang === "en" ? "বাংলা, switch to Bangla" : "English, switch to English"}
      title={lang === "en" ? "Switch to Bangla" : "Switch to English"}
      className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-line px-2.5 text-sm font-medium text-forest-900 transition hover:bg-forest-500/10 min-[400px]:px-3"
    >
      <Languages className="h-[18px] w-[18px] shrink-0" />
      {/* The label hides on the narrowest phones so the header still fits. */}
      <span className="hidden min-[400px]:inline">{lang === "en" ? "বাংলা" : "English"}</span>
    </button>
  );
}
