"use client";

import { motion } from "motion/react";
import T from "@/i18n/T";
import { useLang } from "@/i18n/useLang";
import type { Key } from "@/i18n/dictionary";
import Image from "next/image";

const STEPS = [
  { photo: "/home/fruit-stall.jpg", n: 1 },
  { photo: "/home/scale-seller.jpg", n: 2 },
  { photo: "/home/taka-note.jpg", n: 3 },
  { photo: "/home/harvest-path.jpg", n: 4 },
];

export default function HowItWorks() {
  const { t, L } = useLang();
  return (
    <section className="section bg-forest-50">
      <div className="container-page">
        <h2 className="section-title"><T k="home.how.title" /></h2>
        <p className="section-sub"><T k="home.how.sub" /></p>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ photo, n }, i) => (
            <motion.li
              key={n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card relative overflow-hidden"
            >
              <div className="relative h-40">
                <Image src={photo} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-mango-500 font-display text-lg font-bold text-forest-900 shadow">{L.num(i + 1)}</span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-forest-900">{t(`how.${n}.title` as Key)}</h3>
                <p className="mt-2 text-sm text-muted">{t(`how.${n}.text` as Key)}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
