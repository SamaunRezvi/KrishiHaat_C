import { CATEGORIES_BN, CROPS_BN, DISTRICTS_BN, MONTHS_BN, bnDigits, seasonBn } from "./bnData";
import type { Lang } from "./dictionary";
import { titleCase } from "@/lib/format";

// Formatting helpers that follow the chosen language. English output matches the rest of the site.
export function localize(lang: Lang) {
  const bn = lang === "bn";
  const num = (n: number) => (bn ? bnDigits(Math.round(n).toLocaleString("en-IN")) : Math.round(n).toLocaleString("en-US"));
  return {
    bn,
    num,
    digits: (v: string | number) => (bn ? bnDigits(v) : String(v)),
    money: (n: number) => `৳${bn ? bnDigits(Math.round(n).toLocaleString("en-IN")) : Math.round(n).toLocaleString("en-BD")}`,
    date: (d: string | Date) => {
      const x = new Date(d);
      if (!bn) return x.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
      return `${bnDigits(x.getDate())} ${MONTHS_BN[x.getMonth()]} ${bnDigits(x.getFullYear())}`;
    },
    crop: (name: string) => (bn && CROPS_BN[name]) || name,
    category: (name: string) => (bn && CATEGORIES_BN[name]) || name,
    district: (name: string) => (bn && DISTRICTS_BN[name]) || name,
    season: (s: string) => (bn ? seasonBn(s) : s),
    title: (b: { title: string; titleBn?: string }) => (bn && b.titleBn) || titleCase(b.title),
  };
}
