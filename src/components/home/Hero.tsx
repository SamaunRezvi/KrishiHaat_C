"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, BadgeCheck, Truck, Wallet } from "lucide-react";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-forest-900 text-white">
      <svg className="absolute inset-x-0 bottom-0 h-40 w-full text-forest-700/60" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 110C240 40 420 150 720 90s520-70 720 10V160H0Z" fill="currentColor" />
      </svg>
      <svg className="absolute inset-x-0 bottom-0 h-28 w-full text-forest-600/50" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 80C300 20 520 110 820 60s420-40 620 20v40H0Z" fill="currentColor" />
      </svg>
      <motion.div
        className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-mango-500/25 blur-3xl"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
        aria-hidden="true"
      />

      <div className="container-page relative grid items-center gap-12 pb-28 pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:pb-36 lg:pt-24">
        <div>
          <motion.p {...fade(0)} className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-4 py-1.5 text-sm font-medium text-mango-400">
            <BadgeCheck className="h-4 w-4" /> Verified farmer groups only
          </motion.p>
          <motion.h1 {...fade(0.1)} className="mt-6 text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">
            Pre-order this season&apos;s harvest, <span className="text-mango-400">straight from the farmer.</span>
          </motion.h1>
          <motion.p {...fade(0.2)} className="mt-6 max-w-xl text-lg text-forest-100/90">
            Himsagar mango, lychee, chinigura rice, wild honey and river fish. Pay before it is picked, skip the middlemen, and get it fresh at a fair price.
          </motion.p>
          <motion.div {...fade(0.3)} className="mt-9 flex flex-wrap gap-4">
            <Link href="/batches" className="btn-accent px-7 py-3 text-base">
              Browse Harvests <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/register" className="btn border border-white/60 px-7 py-3 text-base text-white hover:bg-white/10">
              Sell Your Harvest
            </Link>
          </motion.div>
        </div>

        <motion.ul {...fade(0.35)} className="grid gap-4">
          {[
            { icon: Wallet, title: "Farmer gets paid early", text: "Your pre-order funds the harvest, so growers earn before the crop is cut." },
            { icon: BadgeCheck, title: "Traceable source", text: "Every batch shows the farm, the district and the harvest date." },
            { icon: Truck, title: "Delivered after harvest", text: "Track the batch from open to dispatched to delivered." },
          ].map(({ icon: Icon, title, text }, i) => (
            <motion.li
              key={title}
              whileHover={{ x: -6 }}
              className="flex gap-4 rounded-2xl border border-forest-600/60 bg-forest-700/60 p-5 backdrop-blur"
              style={{ marginLeft: `${i * 14}px` }}
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mango-500 text-forest-900"><Icon className="h-5 w-5" /></span>
              <div>
                <h2 className="font-sans text-base font-semibold">{title}</h2>
                <p className="mt-1 text-sm text-forest-100/80">{text}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
