"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, BadgeCheck, ChevronDown } from "lucide-react";
import { useLang } from "@/i18n/useLang";
import type { Key } from "@/i18n/dictionary";
import { useCurrentUser } from "@/hooks/useCurrentUser";

const SLIDES = [
  { src: "/hero/paddy.jpg", en: "Golden paddy, ready for harvest", bn: "পাকা সোনালি ধান, কাটার অপেক্ষায়" },
  { src: "/hero/planting.jpg", en: "Rice planting in Gaibandha", bn: "গাইবান্ধায় ধান রোপণ" },
  { src: "/hero/mango.jpg", en: "Himsagar mango on the tree", bn: "গাছে হিমসাগর আম" },
  { src: "/hero/hilsa.jpg", en: "Fresh hilsa from Chandpur", bn: "চাঁদপুরের তাজা ইলিশ" },
  { src: "/hero/lychee.jpg", en: "Lychee ripening on the branch", bn: "ডালে পাকছে লিচু" },
];
const SLIDE_MS = 6000;

const CARDS: { photo: string; title: Key; text: Key }[] = [
  { photo: "/home/farmer-smile.jpg", title: "hero.card1.title", text: "hero.card1.text" },
  { photo: "/home/field-river.jpg", title: "hero.card2.title", text: "hero.card2.text" },
  { photo: "/home/van-rider.jpg", title: "hero.card3.title", text: "hero.card3.text" },
];

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export default function Hero() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const { loggedIn, role, loading } = useCurrentUser();
  // Selling is for farmer groups: guests are sent to register, operators to the batch form, buyers and admins see nothing.
  const sellHref = loading ? null : !loggedIn ? "/register" : role === "operator" ? "/dashboard/operator/add-batch" : null;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => clearInterval(id);
  }, [index]);

  const slide = SLIDES[index];
  const next = SLIDES[(index + 1) % SLIDES.length];

  return (
    // Fills the first screen below the 4rem navbar; svh keeps it steady while mobile browser bars move.
    <section className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-forest-900 text-white">
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.src}
          className="absolute inset-0 -z-20"
          initial={{ opacity: 0, scale: reduce ? 1 : 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.2 }, scale: { duration: SLIDE_MS / 1000 + 1.2, ease: "linear" } }}
        >
          <Image src={slide.src} alt={lang === "bn" ? slide.bn : slide.en} fill priority={index === 0} quality={85} sizes="100vw" className="object-cover" />
        </motion.div>
      </AnimatePresence>
      {/* Warms the cache so the next slide fades in without a blank frame. */}
      <Image src={next.src} alt="" fill quality={85} sizes="100vw" className="pointer-events-none -z-30 object-cover opacity-0" aria-hidden="true" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-900/95 via-forest-900/70 to-forest-900/25" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-forest-900/90 to-transparent" aria-hidden="true" />

      <div className="container-page grid flex-1 items-center gap-12 py-14 sm:py-20 short:py-8 tiny:py-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-mango-400 backdrop-blur tiny:py-1 tiny:text-xs">
            <BadgeCheck className="h-4 w-4" /> {t("hero.badge")}
          </motion.p>
          <motion.h1 {...fade(0.1)} className="mt-6 text-4xl font-semibold leading-[1.15] sm:text-5xl lg:text-6xl short:mt-4 short:text-[2rem] short:sm:text-5xl short:lg:text-5xl! tiny:mt-3 tiny:text-3xl tiny:sm:text-3xl">
            {t("hero.title1")} <span className="text-mango-400">{t("hero.title2")}</span>
          </motion.h1>
          <motion.p {...fade(0.2)} className="mt-6 max-w-xl text-base text-white/90 sm:text-lg short:mt-4 tiny:mt-2 tiny:line-clamp-2 tiny:text-sm tiny:sm:text-sm">
            {t("hero.sub")}
          </motion.p>
          <motion.div {...fade(0.3)} className="mt-9 flex flex-col gap-3 short:mt-6 tiny:mt-4 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link href="/batches" className="btn-accent px-7 py-3 text-base tiny:py-2">
              {t("hero.browse")} <ArrowRight className="h-4 w-4" />
            </Link>
            {sellHref && <Link href={sellHref} className="btn border border-white/60 px-7 py-3 text-base text-white backdrop-blur hover:bg-white/10 tiny:py-2">
              {t("hero.sell")}
            </Link>}
          </motion.div>
        </div>

        <motion.ul {...fade(0.35)} className="hidden gap-4 short:gap-3 lg:grid">
          {CARDS.map(({ photo, title, text }, i) => (
            <motion.li
              key={title}
              whileHover={{ x: -6 }}
              className="flex gap-4 rounded-2xl border border-white/15 bg-forest-900/45 p-5 shadow-xl short:p-4 backdrop-blur-md"
              style={{ marginLeft: `${i * 14}px` }}
            >
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl ring-2 ring-mango-400/70"><Image src={photo} alt="" fill sizes="56px" className="object-cover" /></span>
              <div>
                <h2 className="font-sans text-base font-semibold">{t(title)}</h2>
                <p className="mt-1 text-sm text-white/80">{t(text)}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <div className="container-page flex items-end justify-between gap-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] tiny:pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <p className="min-w-0 truncate text-xs text-white/75 sm:text-sm" aria-live="polite">{lang === "bn" ? slide.bn : slide.en}</p>
        <div className="flex shrink-0 items-center gap-1" role="tablist" aria-label="Slides">
          {SLIDES.map((s, i) => (
            <button
              key={s.src}
              role="tab"
              aria-selected={i === index}
              aria-label={`${i + 1} / ${SLIDES.length}`}
              onClick={() => setIndex(i)}
              className="grid h-8 w-8 place-items-center"
            >
              <span className={`block h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-mango-400" : "w-1.5 bg-white/60"}`} />
            </button>
          ))}
        </div>
      </div>
      <ChevronDown className="pointer-events-none absolute bottom-3 left-1/2 hidden h-6 w-6 -translate-x-1/2 animate-bounce text-white/70 sm:block tiny:hidden" aria-hidden="true" />
    </section>
  );
}
