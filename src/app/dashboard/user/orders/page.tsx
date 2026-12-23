"use client";

import Link from "next/link";
import { useState } from "react";
import { FileDown } from "lucide-react";
import PageHeader from "@/components/dashboard/PageHeader";
import DataTable from "@/components/dashboard/DataTable";
import Thumb from "@/components/dashboard/Thumb";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import { TableSkeleton } from "@/components/ui/Skeleton";
import ReviewModal from "@/components/dashboard/ReviewModal";
import Stars from "@/components/ui/Stars";
import { useApi } from "@/hooks/useApi";
import { formatDate, taka, titleCase } from "@/lib/format";
import { downloadInvoice } from "@/lib/invoice";
import type { Order } from "@/lib/types";

const FILTERS = ["all", "confirmed", "dispatched", "delivered", "cancelled", "failed"] as const;

export default function MyOrdersPage() {
  const { data, loading, error, reload } = useApi<Order[]>("/orders/my");
  const [reviewing, setReviewing] = useState<Order | null>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");

  const rows = (data || []).filter((o) => filter === "all" || o.status === filter);

  return (
    <>
      <PageHeader title="My orders" subtitle="Every pre-order you have placed." />
      <div className="mb-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize ${filter === f ? "bg-forest-600 text-white" : "bg-white text-forest-700 ring-1 ring-line hover:bg-forest-50"}`}>
            {f}
          </button>
        ))}
      </div>

      {loading ? <TableSkeleton /> : error ? <EmptyState title="Could not load orders" text={error} /> : !rows.length ? (
        <EmptyState title="No orders here" text={filter === "all" ? "You have not placed an order yet." : `No ${filter} orders.`} action={<Link href="/batches" className="btn-primary">Browse Harvests</Link>} />
      ) : (
        <>
          <div className="hidden md:block">
            <DataTable
              rows={rows}
              rowKey={(o) => o._id}
              columns={[
                { header: "Batch", cell: (o) => (<div className="flex items-center gap-3"><Thumb src={o.image} alt={o.batchTitle} /><div className="min-w-0"><Link href={`/batches/${o.batchId}`} className="line-clamp-1 font-semibold text-forest-900 hover:underline">{titleCase(o.batchTitle)}</Link><p className="text-xs text-muted">{o.farmName}</p></div></div>) },
                { header: "Kg", cell: (o) => <span className="whitespace-nowrap">{o.quantityKg} kg</span> },
                { header: "Total", cell: (o) => taka(o.totalAmount) },
                { header: "Harvest", cell: (o) => formatDate(o.harvestDate) },
                { header: "Order", cell: (o) => <StatusBadge value={o.status} /> },
                { header: "Payment", cell: (o) => <StatusBadge value={o.paymentStatus} /> },
                { header: "Invoice", cell: (o) => o.paymentStatus === "paid" ? <button onClick={() => downloadInvoice(o)} className="btn-ghost !px-3 !py-1.5 text-xs"><FileDown className="h-4 w-4" /> PDF</button> : <span className="text-muted">n/a</span> },
                { header: "Review", cell: (o) => o.rating ? <Stars value={o.rating} /> : o.status === "delivered" ? <button onClick={() => setReviewing(o)} className="btn-outline !px-3 !py-1.5 text-xs">Rate</button> : <span className="text-muted">n/a</span> },
              ]}
            />
          </div>
          <div className="grid gap-4 md:hidden">
            {rows.map((o) => (
              <div key={o._id} className="card p-4">
                <div className="flex gap-3"><Thumb src={o.image} alt={o.batchTitle} /><div><p className="font-semibold text-forest-900">{titleCase(o.batchTitle)}</p><p className="text-xs text-muted">{o.farmName}</p></div></div>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <div><dt className="text-xs text-muted">Quantity</dt><dd>{o.quantityKg} kg</dd></div>
                  <div><dt className="text-xs text-muted">Total</dt><dd>{taka(o.totalAmount)}</dd></div>
                  <div><dt className="text-xs text-muted">Harvest</dt><dd>{formatDate(o.harvestDate)}</dd></div>
                </dl>
                <div className="mt-3 flex flex-wrap items-center gap-2">{o.paymentStatus === "paid" && <button onClick={() => downloadInvoice(o)} className="btn-ghost !px-3 !py-1.5 text-xs"><FileDown className="h-4 w-4" /> Invoice</button>}<StatusBadge value={o.status} /><StatusBadge value={o.paymentStatus} />{o.rating ? <Stars value={o.rating} /> : o.status === "delivered" ? <button onClick={() => setReviewing(o)} className="btn-outline !px-3 !py-1.5 text-xs">Rate</button> : null}</div>
              </div>
            ))}
          </div>
        </>
      )}
      <ReviewModal order={reviewing} onClose={() => setReviewing(null)} onSaved={reload} />
    </>
  );
}
