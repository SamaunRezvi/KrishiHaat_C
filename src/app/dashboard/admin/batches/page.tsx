"use client";

import { useState } from "react";
import PageHeader from "@/components/dashboard/PageHeader";
import DataTable from "@/components/dashboard/DataTable";
import Thumb from "@/components/dashboard/Thumb";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useApi } from "@/hooks/useApi";
import { formatDate, titleCase } from "@/lib/format";
import type { Batch } from "@/lib/types";

const STATUSES = ["all", "open", "dispatched", "delivered", "cancelled"] as const;

export default function AdminBatchesPage() {
  const [status, setStatus] = useState<(typeof STATUSES)[number]>("all");
  const { data, loading, error } = useApi<Batch[]>(`/admin/batches${status === "all" ? "" : `?status=${status}`}`);

  return (
    <>
      <PageHeader title="All batches" subtitle="Read-only view of every batch on the platform." />
      <div className="mb-5 flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <button key={s} onClick={() => setStatus(s)} className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize ${status === s ? "bg-forest-600 text-white" : "bg-white text-forest-700 ring-1 ring-line hover:bg-forest-50"}`}>{s}</button>
        ))}
      </div>
      {loading ? <TableSkeleton /> : error ? <EmptyState title="Could not load batches" text={error} /> : !data?.length ? <EmptyState title="No batches found" /> : (
        <DataTable
          rows={data}
          rowKey={(b) => b._id}
          columns={[
            { header: "Batch", cell: (b) => (<div className="flex items-center gap-3"><Thumb src={b.image} alt={b.title} /><span className="line-clamp-2 max-w-[14rem] font-semibold text-forest-900">{titleCase(b.title)}</span></div>) },
            { header: "Operator", cell: (b) => (<div><p>{b.operatorName}</p><p className="text-xs text-muted">{b.farmName}</p></div>) },
            { header: "Crop", cell: (b) => b.cropName },
            { header: "Harvest", cell: (b) => formatDate(b.harvestDate) },
            { header: "Sold / Total", cell: (b) => `${b.totalKg - b.availableKg} / ${b.totalKg} kg` },
            { header: "Status", cell: (b) => <StatusBadge value={b.status} /> },
          ]}
        />
      )}
    </>
  );
}
