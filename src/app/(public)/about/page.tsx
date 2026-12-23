import type { Metadata } from "next";
import Link from "next/link";
import HowItWorks from "@/components/home/HowItWorks";
import { PHOTO_CREDITS } from "@/lib/photoCredits";

export const metadata: Metadata = { title: "About" };

const ROLES = [
  { title: "Buyers", text: "Browse open batches, pre-order the kg you need, pay with SSLCommerz and follow your order until it arrives." },
  { title: "Operators", text: "Farmer cooperatives and agro-entrepreneurs list upcoming harvests once an admin has verified them." },
  { title: "Admins", text: "Manage the crop list, verify operators, watch every batch and transaction and read platform analytics." },
];

export default function AboutPage() {
  return (
    <>
      <section className="container-page section">
        <h1 className="section-title">About KrishiHaat</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
          In Bangladesh, mangoes, lychee, aromatic rice, honey and river fish usually pass through three or four middlemen before they reach a city buyer. Farmers get a low price and buyers pay more for produce they cannot trace. KrishiHaat lets verified farmer groups sell an upcoming harvest directly to buyers, so the farmer knows the demand and is paid before the crop is picked.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {ROLES.map((r) => (
            <div key={r.title} className="card p-6">
              <h2 className="text-xl font-semibold text-forest-900">{r.title}</h2>
              <p className="mt-3 text-sm text-muted">{r.text}</p>
            </div>
          ))}
        </div>
      </section>
      <HowItWorks />
      <section className="section">
        <div className="container-page text-center">
          <h2 className="section-title">Ready to start?</h2>
          <div className="mt-6 flex justify-center gap-4">
            <Link href="/batches" className="btn-primary">Browse Harvests</Link>
            <Link href="/register" className="btn-outline">Sell Your Harvest</Link>
          </div>
        </div>
      </section>
      <section className="container-page pb-16">
        <h2 className="text-xl font-semibold text-forest-900">Photo credits</h2>
        <ul className="mt-3 grid gap-1 text-sm text-muted sm:grid-cols-2">
          {PHOTO_CREDITS.map((p) => (
            <li key={p.crop}>
              {p.crop}: <a href={p.source} target="_blank" rel="noopener noreferrer" className="underline hover:text-forest-700">{p.artist}</a>, {p.license}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
