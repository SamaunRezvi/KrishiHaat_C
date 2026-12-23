"use client";

import Image from "next/image";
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
    { photo: "/home/farmer-group.jpg", value: L.num(stats.farmGroups), label: t("stats.farms") },
    { photo: "/home/kawran-bazar.jpg", value: L.num(stats.openBatches), label: t("stats.open") },
    { photo: "/home/baskets.jpg", value: `${L.num(stats.kgPreOrdered)} ${L.bn ? "কেজি" : "kg"}`, label: t("stats.kg") },
    { photo: "/home/river-fields.jpg", value: L.num(stats.districts), label: t("stats.districts") },
  ];
  return (
    <section className="relative z-10 pt-12 sm:pt-16">
      <div className="container-page">
        <ul className="card grid grid-cols-2 gap-6 p-6 shadow-lg md:grid-cols-4">
          {items.map(({ photo, value, label }) => (
            <li key={label} className="flex items-center gap-3">
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl"><Image src={photo} alt="" fill sizes="56px" className="object-cover" /></span>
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
