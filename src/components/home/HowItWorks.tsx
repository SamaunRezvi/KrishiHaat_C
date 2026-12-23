"use client";

import { motion } from "motion/react";
import T from "@/i18n/T";
import { useLang } from "@/i18n/useLang";
import type { Key } from "@/i18n/dictionary";
import { CreditCard, PackageCheck, Scale, Search } from "lucide-react";

const STEPS = [
  { icon: Search, n: 1 },
  { icon: Scale, n: 2 },
  { icon: CreditCard, n: 3 },
  { icon: PackageCheck, n: 4 },
];

export default function HowItWorks() {
  const { t, L } = useLang();
  return (
    <section className="section bg-forest-50">
      <div className="container-page">
        <h2 className="section-title"><T k="home.how.title" /></h2>
        <p className="section-sub"><T k="home.how.sub" /></p>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, n }, i) => (
            <motion.li
              key={n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card relative p-6"
            >
              <span className="absolute right-5 top-4 font-display text-5xl font-semibold text-forest-100">{L.num(i + 1)}</span>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-forest-600 text-white"><Icon className="h-6 w-6" /></span>
              <h3 className="mt-5 text-lg font-semibold text-forest-900">{t(`how.${n}.title` as Key)}</h3>
              <p className="mt-2 text-sm text-muted">{t(`how.${n}.text` as Key)}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
