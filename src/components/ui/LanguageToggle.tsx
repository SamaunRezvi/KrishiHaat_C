"use client";

import { useLang } from "@/i18n/useLang";

export default function LanguageToggle() {
  const { lang, setLang } = useLang();
  const next = lang === "en" ? "bn" : "en";
  return (
    <button
      onClick={() => setLang(next)}
      aria-label={lang === "en" ? "Switch to Bangla" : "Switch to English"}
      className="grid h-10 min-w-10 place-items-center rounded-full px-2 text-sm font-semibold text-forest-700 hover:bg-forest-50"
    >
      {lang === "en" ? "বাংলা" : "EN"}
    </button>
  );
}
