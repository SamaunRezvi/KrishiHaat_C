import { Quote } from "lucide-react";

const VOICES = [
  { name: "Nusrat Jahan", role: "Buyer, Dhaka", text: "I ordered 20 kg of Himsagar and it came two days after the farmer picked it. The batch page showed exactly which farm it was from." },
  { name: "Abdul Karim", role: "Barind Mango Growers, Rajshahi", text: "With pre-orders I knew how many kg to pick before the first tree was touched. Payment reached us without chasing a middleman." },
  { name: "Tanvir Hasan", role: "Buyer, Chattogram", text: "The assistant suggested a fragrant rice batch for a family dinner and linked straight to it. Ordering took a minute." },
];

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container-page">
        <h2 className="section-title">What buyers and farmers say</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {VOICES.map((v) => (
            <figure key={v.name} className="card flex h-full flex-col p-6">
              <Quote className="h-8 w-8 text-mango-500" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted">{v.text}</blockquote>
              <figcaption className="mt-5 border-t border-line pt-4">
                <p className="font-semibold text-forest-900">{v.name}</p>
                <p className="text-xs text-muted">{v.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
