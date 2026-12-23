"use client";

import { useState } from "react";
import { toast } from "sonner";
import PageHeader from "@/components/dashboard/PageHeader";
import DataTable from "@/components/dashboard/DataTable";
import Thumb from "@/components/dashboard/Thumb";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useApi } from "@/hooks/useApi";
import { api, errorMessage } from "@/lib/api";
import { formatDate, titleCase } from "@/lib/format";
import type { Batch } from "@/lib/types";

// Only finished batches can go: open and dispatched ones still have buyers waiting.
const DELETABLE = ["delivered", "cancelled"];
const count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
const STATUSES = ["all", "open", "dispatched", "delivered", "cancelled"] as const;

export default function AdminBatchesPage() {
  const [status, setStatus] = useState<(typeof STATUSES)[number]>("all");
  const [removing, setRemoving] = useState<Batch | null>(null);
  const [busy, setBusy] = useState(false);
  const { data, loading, error, reload } = useApi<Batch[]>(`/admin/batches${status === "all" ? "" : `?status=${status}`}`);

  async function deleteBatch() {
    if (!removing) return;
    setBusy(true);
    try {
      const res = await api<{ orders: number; payments: number }>(`/admin/batches/${removing._id}`, { method: "DELETE", auth: true });
      toast.success(`${titleCase(removing.title)} was deleted with ${count(res.orders, "order")} and ${count(res.payments, "payment")}`);
      setRemoving(null);
      reload();
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="All batches" subtitle="Every batch on the platform. Delivered and cancelled batches can be deleted together with their orders and payments." />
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
            { header: "Action", cell: (b) => DELETABLE.includes(b.status) ? (
              <button onClick={() => setRemoving(b)} className="btn-outline !px-3 !py-1.5 text-xs !text-red-600 [.dark_&]:!text-red-400">Delete</button>
            ) : <span className="text-xs text-muted">In progress</span> },
          ]}
        />
      )}
      <ConfirmModal
        open={Boolean(removing)}
        busy={busy}
        danger
        title={`Delete ${removing ? titleCase(removing.title) : ""}?`}
        message="The batch, its orders and its payment records are removed for good. Buyers lose these orders from their history."
        confirmLabel="Delete"
        onConfirm={deleteBatch}
        onClose={() => setRemoving(null)}
      />
    </>
  );
}
