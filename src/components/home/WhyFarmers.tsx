import T from "@/i18n/T";
import type { Key } from "@/i18n/dictionary";
import Image from "next/image";

const POINTS: { photo: string; title: Key; text: Key }[] = [
  { photo: "/home/village-market.jpg", title: "why.1.title", text: "why.1.text" },
  { photo: "/home/farmer-harvest.jpg", title: "why.2.title", text: "why.2.text" },
  { photo: "/home/tomatoes.jpg", title: "why.3.title", text: "why.3.text" },
  { photo: "/home/field-workers.jpg", title: "why.4.title", text: "why.4.text" },
];

export default function WhyFarmers() {
  return (
    <section className="section bg-forest-900 text-white">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div className="lg:pr-4">
          <h2 className="text-3xl font-semibold sm:text-4xl"><T k="home.why.title" /></h2>
          <span className="mt-4 block h-1 w-14 rounded-full bg-mango-400" aria-hidden="true" />
          <p className="mt-5 text-lg leading-relaxed text-forest-100/85">
            <T k="why.text" />
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {POINTS.map(({ photo, title, text }) => (
            <div key={title} className="overflow-hidden rounded-2xl border border-forest-700 bg-forest-700/40">
              <div className="relative h-36">
                <Image src={photo} alt="" fill sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="font-sans text-base font-semibold"><T k={title} /></h3>
                <p className="mt-2 text-sm text-forest-100/80"><T k={text} /></p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
