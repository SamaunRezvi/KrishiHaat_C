"use client";

import Image from "next/image";
import Link from "next/link";
import T from "@/i18n/T";
import { useLang } from "@/i18n/useLang";
import type { Crop } from "@/lib/types";

export default function CropsInSeason({ crops }: { crops: Crop[] }) {
  const { L } = useLang();
  if (!crops.length) return null;
  return (
    <section className="section">
      <div className="container-page">
        <h2 className="section-title"><T k="home.crops.title" /></h2>
        <p className="section-sub"><T k="crops.sub" /></p>
        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
          {crops.slice(0, 8).map((c) => (
            <Link key={c._id} href={`/batches?category=${encodeURIComponent(c.category)}`} className="group card overflow-hidden transition hover:shadow-lg">
              <div className="relative h-36 w-full bg-forest-100">
                <Image src={c.image} alt={c.name} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-4">
                <h3 className="text-base font-semibold text-forest-900">{L.crop(c.name)}</h3>
                <p className="mt-1 text-xs text-muted">{L.category(c.category)} &middot; {L.season(c.season)}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
