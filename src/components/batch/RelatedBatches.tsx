import BatchCard from "@/components/BatchCard";
import { api } from "@/lib/api";
import type { Batch, BatchPage } from "@/lib/types";

// More open batches from the same category, so a buyer can compare.
export default async function RelatedBatches({ batch }: { batch: Batch }) {
  const res = await api<BatchPage>(`/batches?category=${encodeURIComponent(batch.category)}&available=true&limit=4`).catch(() => null);
  const others = (res?.batches || []).filter((b) => b._id !== batch._id).slice(0, 3);
  if (!others.length) return null;

  return (
    <section className="mt-16">
      <h2 className="text-2xl font-semibold text-forest-900">More {batch.category.toLowerCase()} batches</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {others.map((b, i) => <BatchCard key={b._id} batch={b} index={i} />)}
      </div>
    </section>
  );
}
