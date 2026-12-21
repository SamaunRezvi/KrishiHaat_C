import Link from "next/link";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import CropsInSeason from "@/components/home/CropsInSeason";
import StatsStrip, { type PublicStats } from "@/components/home/StatsStrip";
import Testimonials from "@/components/home/Testimonials";
import WhyFarmers from "@/components/home/WhyFarmers";
import BatchCard from "@/components/BatchCard";
import T from "@/i18n/T";
import EmptyState from "@/components/ui/EmptyState";
import { api } from "@/lib/api";
import type { BatchPage, Crop } from "@/lib/types";

export const dynamic = "force-dynamic";

async function load() {
  try {
    const [batches, crops, stats] = await Promise.all([
      api<BatchPage>("/batches?limit=6&available=true&sort=latest"),
      api<Crop[]>("/crops?active=true"),
      api<PublicStats>("/stats").catch(() => null),
    ]);
    return { batches: batches.batches, crops, stats };
  } catch {
    return { batches: [], crops: [], stats: null };
  }
}

export default async function HomePage() {
  const { batches, crops, stats } = await load();
  return (
    <>
      <Hero />
      <StatsStrip stats={stats} />
      <section className="section">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="section-title"><T k="home.open.title" /></h2>
              <p className="section-sub"><T k="home.open.sub" /></p>
            </div>
            <Link href="/batches" className="btn-outline"><T k="home.open.all" /></Link>
          </div>
          <div className="mt-10">
            {batches.length ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {batches.map((b, i) => <BatchCard key={b._id} batch={b} index={i} />)}
              </div>
            ) : (
              <EmptyState title="No open batches yet" text="Farmers are preparing the next harvest. Check back soon." />
            )}
          </div>
        </div>
      </section>
      <HowItWorks />
      <CropsInSeason crops={crops} />
      <WhyFarmers />
      <Testimonials />
    </>
  );
}
