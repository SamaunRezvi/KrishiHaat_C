import T from "@/i18n/T";
import { HandCoins, Leaf, ShieldCheck, Route } from "lucide-react";

const POINTS = [
  { icon: HandCoins, title: "A fairer price", text: "Fewer hands between the field and you means more for the grower and less for you to pay." },
  { icon: Route, title: "Know where it came from", text: "Each batch names the farm group, the district and the expected harvest date." },
  { icon: Leaf, title: "Picked fresh to order", text: "Nothing sits in a warehouse. Farmers pick after the pre-orders are in." },
  { icon: ShieldCheck, title: "Verified operators", text: "Only farmer groups checked by our admins can list a harvest." },
];

export default function WhyFarmers() {
  return (
    <section className="section bg-forest-900 text-white">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-3xl font-semibold sm:text-4xl"><T k="home.why.title" /></h2>
          <p className="mt-4 text-forest-100/85">
            Mangoes, lychee and fish often pass through three or four middlemen before reaching a city kitchen. Pre-orders cut that chain and give growers demand they can count on.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {POINTS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-forest-700 bg-forest-700/40 p-6">
              <Icon className="h-7 w-7 text-mango-400" />
              <h3 className="mt-4 font-sans text-base font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-forest-100/80">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
