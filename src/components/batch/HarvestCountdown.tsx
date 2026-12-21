"use client";

import { useSyncExternalStore } from "react";
import { Clock } from "lucide-react";

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
};

// Re-reads the clock every minute. The server snapshot is 0 so hydration matches.
export default function HarvestCountdown({ harvestDate }: { harvestDate: string }) {
  const now = useSyncExternalStore(subscribe, () => Math.floor(Date.now() / 60_000) * 60_000, () => 0);
  if (!now) return null;

  const ms = new Date(harvestDate).getTime() - now;
  if (ms <= 0) return <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-stone-200 px-3 py-1 text-xs font-semibold text-stone-700"><Clock className="h-3.5 w-3.5" /> Orders closed</p>;

  const days = Math.floor(ms / 86_400_000);
  const hours = Math.floor((ms % 86_400_000) / 3_600_000);
  return (
    <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-mango-100 px-3 py-1 text-xs font-semibold text-mango-600">
      <Clock className="h-3.5 w-3.5" /> Orders close in {days > 0 ? `${days} day${days === 1 ? "" : "s"} ` : ""}{hours} hr
    </p>
  );
}
