"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { CalendarDays, MapPin, Tractor } from "lucide-react";
import type { Batch } from "@/lib/types";
import Stars from "@/components/ui/Stars";
import T from "@/i18n/T";
import { formatDate, taka } from "@/lib/format";

export default function BatchCard({ batch, index = 0 }: { batch: Batch; index?: number }) {
  const soldOut = batch.availableKg <= 0;
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -6 }}
      className="card flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lg"
    >
      <div className="relative h-48 w-full shrink-0 bg-forest-100">
        <Image src={batch.image} alt={batch.title} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-forest-700">{batch.cropName}</span>
        {soldOut && <span className="absolute right-3 top-3 rounded-full bg-clay-500 px-3 py-1 text-xs font-semibold text-white">Sold Out</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 min-h-[3.25rem] text-lg font-semibold leading-snug text-forest-900">{batch.title}</h3>
        <ul className="mt-3 space-y-1.5 text-sm text-muted">
          <li className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-forest-500" /> {batch.district}</li>
          <li className="flex items-center gap-2"><CalendarDays className="h-4 w-4 shrink-0 text-forest-500" /> Harvest {formatDate(batch.harvestDate)}</li>
          <li className="flex items-center gap-2 truncate"><Tractor className="h-4 w-4 shrink-0 text-forest-500" /> <span className="truncate">{batch.farmName}</span></li>
          <li className="flex h-5 items-center gap-2">
            {batch.farmRating?.count ? (
              <>
                <Stars value={batch.farmRating.average} />
                <span className="text-xs">{batch.farmRating.average} ({batch.farmRating.count})</span>
              </>
            ) : (
              <span className="text-xs">No reviews yet</span>
            )}
          </li>
        </ul>
        <div className="mt-4 flex items-end justify-between border-t border-line pt-4">
          <div>
            <p className="text-xl font-bold text-forest-700">{taka(batch.pricePerKg)}<span className="text-sm font-medium text-muted"> /kg</span></p>
          </div>
          <p className={`text-sm font-medium ${soldOut ? "text-clay-500" : "text-forest-700"}`}>
            {soldOut ? "No kg left" : `${batch.availableKg} kg left`}
          </p>
        </div>
        <Link href={`/batches/${batch._id}`} className="btn-primary mt-4 w-full"><T k="batches.view" /></Link>
      </div>
    </motion.article>
  );
}
