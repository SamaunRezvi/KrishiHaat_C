import { Suspense } from "react";
import type { Metadata } from "next";
import BatchesView from "./BatchesView";
import T from "@/i18n/T";
import { CardGridSkeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = { title: "Harvest Batches" };

export default function BatchesPage() {
  return (
    <div className="container-page section">
      <h1 className="section-title"><T k="batches.title" /></h1>
      <p className="section-sub"><T k="batches.sub" /></p>
      <div className="mt-8">
        <Suspense fallback={<CardGridSkeleton count={9} />}>
          <BatchesView />
        </Suspense>
      </div>
    </div>
  );
}
