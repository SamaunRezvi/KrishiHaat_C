import T from "@/i18n/T";
import type { Key } from "@/i18n/dictionary";
import { HandCoins, Leaf, ShieldCheck, Route } from "lucide-react";

const POINTS: { icon: typeof Leaf; title: Key; text: Key }[] = [
  { icon: HandCoins, title: "why.1.title", text: "why.1.text" },
  { icon: Route, title: "why.2.title", text: "why.2.text" },
  { icon: Leaf, title: "why.3.title", text: "why.3.text" },
  { icon: ShieldCheck, title: "why.4.title", text: "why.4.text" },
];

export default function WhyFarmers() {
  return (
    <section className="section bg-forest-900 text-white">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-3xl font-semibold sm:text-4xl"><T k="home.why.title" /></h2>
          <p className="mt-4 text-forest-100/85">
            <T k="why.text" />
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {POINTS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-forest-700 bg-forest-700/40 p-6">
              <Icon className="h-7 w-7 text-mango-400" />
              <h3 className="mt-4 font-sans text-base font-semibold"><T k={title} /></h3>
              <p className="mt-2 text-sm text-forest-100/80"><T k={text} /></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
