import { Suspense } from "react";
import type { Metadata } from "next";
import BatchesView from "./BatchesView";
import { CardGridSkeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = { title: "Harvest Batches" };

export default function BatchesPage() {
  return (
    <div className="container-page section">
      <h1 className="section-title">Harvest batches</h1>
      <p className="section-sub">Every batch below is open for pre-order. Search, filter and sort to find the harvest you want.</p>
      <div className="mt-8">
        <Suspense fallback={<CardGridSkeleton count={9} />}>
          <BatchesView />
        </Suspense>
      </div>
    </div>
  );
}
