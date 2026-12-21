"use client";

import { useCallback, useSyncExternalStore } from "react";
import { dictionary, type Key, type Lang } from "./dictionary";

const subscribe = (cb: () => void) => {
  window.addEventListener("lang-change", cb);
  return () => window.removeEventListener("lang-change", cb);
};
const read = (): Lang => (localStorage.getItem("lang") === "bn" ? "bn" : "en");

export function useLang() {
  // The server always renders English, then the saved choice is applied after hydration.
  const lang = useSyncExternalStore(subscribe, read, () => "en" as Lang);

  const setLang = useCallback((next: Lang) => {
    localStorage.setItem("lang", next);
    document.documentElement.lang = next;
    window.dispatchEvent(new Event("lang-change"));
  }, []);

  const t = useCallback((key: Key) => dictionary[lang][key], [lang]);
  return { lang, setLang, t };
}
