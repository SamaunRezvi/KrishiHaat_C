"use client";

import { motion } from "motion/react";
import T from "@/i18n/T";
import { CreditCard, PackageCheck, Scale, Search } from "lucide-react";

const STEPS = [
  { icon: Search, title: "Choose a Harvest", text: "Browse open batches by crop, district and harvest date." },
  { icon: Scale, title: "Pre-order in kg", text: "Pick how many kg you want. The total is worked out for you." },
  { icon: CreditCard, title: "Pay Securely", text: "Pay online with SSLCommerz. Your kg is held once payment is verified." },
  { icon: PackageCheck, title: "Get It Delivered After Harvest", text: "The farmer dispatches after picking and you track every step." },
];

export default function HowItWorks() {
  return (
    <section className="section bg-forest-50">
      <div className="container-page">
        <h2 className="section-title"><T k="home.how.title" /></h2>
        <p className="section-sub"><T k="home.how.sub" /></p>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card relative p-6"
            >
              <span className="absolute right-5 top-4 font-display text-5xl font-semibold text-forest-100">{i + 1}</span>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-forest-600 text-white"><Icon className="h-6 w-6" /></span>
              <h3 className="mt-5 text-lg font-semibold text-forest-900">{title}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
