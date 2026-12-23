import { Leaf, MapPinned, Scale, Tractor } from "lucide-react";

export interface PublicStats {
  farmGroups: number;
  openBatches: number;
  kgPreOrdered: number;
  districts: number;
}

export default function StatsStrip({ stats }: { stats: PublicStats | null }) {
  if (!stats) return null;
  const items = [
    { icon: Tractor, value: stats.farmGroups, label: "Verified farm groups" },
    { icon: Leaf, value: stats.openBatches, label: "Open harvest batches" },
    { icon: Scale, value: `${stats.kgPreOrdered.toLocaleString("en-US")} kg`, label: "Pre-ordered so far" },
    { icon: MapPinned, value: stats.districts, label: "Districts supplying" },
  ];
  return (
    <section className="relative z-10 -mt-12">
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
