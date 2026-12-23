import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CalendarDays, MapPin, Package, Tractor, Truck, Wallet } from "lucide-react";
import Stars from "@/components/ui/Stars";
import RelatedBatches from "@/components/batch/RelatedBatches";
import HarvestCountdown from "@/components/batch/HarvestCountdown";
import StorageTips from "@/components/batch/StorageTips";
import OrderPanel from "@/components/batch/OrderPanel";
import { BatchTitle, CropLine, CropName } from "@/components/batch/LocalizedHeading";
import T from "@/i18n/T";
import { api, ApiError } from "@/lib/api";
import { formatDate, taka, titleCase } from "@/lib/format";
import type { Batch } from "@/lib/types";

export const dynamic = "force-dynamic";

async function load(id: string) {
  try {
    return await api<Batch>(`/batches/${id}`);
  } catch (e) {
    if (e instanceof ApiError && (e.status === 404 || e.status === 400)) return null;
    throw e;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const batch = await load(id).catch(() => null);
  return { title: batch ? titleCase(batch.title) : "Batch not found" };
}

export default async function BatchDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const batch = await load(id);
  if (!batch) notFound();

  const sold = batch.totalKg - batch.availableKg;
  const percent = Math.min(100, Math.round((sold / batch.totalKg) * 100));
  const facts = [
    { icon: MapPin, label: "District", value: batch.district },
    { icon: CalendarDays, label: "Harvest date", value: formatDate(batch.harvestDate) },
    { icon: Wallet, label: "Price per kg", value: taka(batch.pricePerKg) },
    { icon: Package, label: "Minimum order", value: `${batch.minOrderKg} kg` },
    { icon: Truck, label: "Delivery charge", value: taka(batch.deliveryCharge) },
  ];

  return (
    <div className="container-page section">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <Link href="/batches" className="hover:text-forest-700 hover:underline"><T k="detail.crumb" /></Link>
        <span className="mx-2">/</span>
        <span className="text-forest-900"><CropName name={batch.cropName} /></span>
      </nav>
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-forest-100">
            <Image src={batch.image} alt={batch.title} fill priority sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
          </div>
          <div className="mt-8">
            <p className="text-sm font-semibold uppercase tracking-wide text-mango-600"><CropLine batch={batch} /></p>
            <h1 className="mt-2 text-3xl font-semibold text-forest-900 sm:text-4xl"><BatchTitle batch={batch} /></h1>
            <p className="mt-4 leading-relaxed text-muted">{batch.description}</p>
            {batch.status === "open" && <HarvestCountdown harvestDate={batch.harvestDate} />}
          </div>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="card flex items-center gap-3 p-4">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-forest-50 text-forest-600"><Icon className="h-5 w-5" /></span>
                <div>
                  <dt className="text-xs text-muted">{label}</dt>
                  <dd className="font-semibold text-forest-900">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="card mt-6 p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-forest-900">{batch.availableKg} kg available</span>
              <span className="text-muted">of {batch.totalKg} kg</span>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-forest-100" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label="Share of the batch already pre-ordered">
              <div className="h-full rounded-full bg-forest-500" style={{ width: `${percent}%` }} />
            </div>
            <p className="mt-2 text-xs text-muted">{percent}% already pre-ordered</p>
          </div>

          <StorageTips batchId={batch._id} crop={batch.cropName} />

          <div className="card mt-6 flex items-center gap-4 p-5">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-forest-600 text-white"><Tractor className="h-6 w-6" /></span>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted">Sold by</p>
              <p className="font-semibold text-forest-900">{batch.farmName}</p>
              <p className="text-sm text-muted">Operator {batch.operatorName} &middot; {batch.district}</p>
              {batch.farmRating?.count ? (
                <p className="mt-1 flex items-center gap-2 text-sm"><Stars value={batch.farmRating.average} /> {batch.farmRating.average} from {batch.farmRating.count} review{batch.farmRating.count === 1 ? "" : "s"}</p>
              ) : null}
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <OrderPanel batch={batch} />
        </aside>
      </div>
      <RelatedBatches batch={batch} />
    </div>
  );
}
