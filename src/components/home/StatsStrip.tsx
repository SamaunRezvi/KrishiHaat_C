"use client";

import { Leaf, MapPinned, Scale, Tractor } from "lucide-react";
import { useLang } from "@/i18n/useLang";

export interface PublicStats {
  farmGroups: number;
  openBatches: number;
  kgPreOrdered: number;
  districts: number;
}

export default function StatsStrip({ stats }: { stats: PublicStats | null }) {
  const { t, L } = useLang();
  if (!stats) return null;
  const items = [
    { icon: Tractor, value: L.num(stats.farmGroups), label: t("stats.farms") },
    { icon: Leaf, value: L.num(stats.openBatches), label: t("stats.open") },
    { icon: Scale, value: `${L.num(stats.kgPreOrdered)} ${L.bn ? "কেজি" : "kg"}`, label: t("stats.kg") },
    { icon: MapPinned, value: L.num(stats.districts), label: t("stats.districts") },
  ];
  return (
    <section className="relative z-10 pt-12 sm:pt-16">
      <div className="container-page">
        <ul className="card grid grid-cols-2 gap-6 p-6 shadow-lg md:grid-cols-4">
          {items.map(({ icon: Icon, value, label }) => (
            <li key={label} className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest-50 text-forest-600"><Icon className="h-5 w-5" /></span>
              <dl className="flex flex-col-reverse">
                <dt className="text-xs text-muted">{label}</dt>
                <dd className="text-xl font-bold text-forest-900">{value}</dd>
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
