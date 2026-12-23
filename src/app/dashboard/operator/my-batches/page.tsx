"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import PageHeader from "@/components/dashboard/PageHeader";
import DataTable from "@/components/dashboard/DataTable";
import Thumb from "@/components/dashboard/Thumb";
import BatchForm, { type BatchPayload } from "@/components/dashboard/BatchForm";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import Modal from "@/components/ui/Modal";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useApi } from "@/hooks/useApi";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { api, errorMessage } from "@/lib/api";
import { formatDate, taka, titleCase } from "@/lib/format";
import type { Batch, Crop } from "@/lib/types";

type Pending = { kind: "delete" | "cancel"; batch: Batch } | null;

export default function MyBatchesPage() {
  const { user } = useCurrentUser();
  const { data, loading, error, reload } = useApi<Batch[]>("/operator/batches");
  const { data: crops } = useApi<Crop[]>("/crops");
  const [editing, setEditing] = useState<Batch | null>(null);
  const [pending, setPending] = useState<Pending>(null);
  const [busy, setBusy] = useState(false);

  async function setStatus(batch: Batch, status: string) {
    try {
      await api(`/batches/${batch._id}/status`, { method: "PATCH", auth: true, body: { status } });
      toast.success(`Batch marked ${status}`);
      reload();
    } catch (e) {
      toast.error(errorMessage(e));
    }
  }

  async function confirm() {
    if (!pending) return;
    setBusy(true);
    try {
      if (pending.kind === "delete") {
        await api(`/batches/${pending.batch._id}`, { method: "DELETE", auth: true });
        toast.success("Batch deleted");
      } else {
        await api(`/batches/${pending.batch._id}/status`, { method: "PATCH", auth: true, body: { status: "cancelled" } });
        toast.success("Batch cancelled. Paid orders are now refund pending");
      }
      setPending(null);
      reload();
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  async function saveEdit(payload: BatchPayload) {
    if (!editing) return;
    await api(`/batches/${editing._id}`, { method: "PATCH", auth: true, body: payload });
    toast.success("Batch updated");
    setEditing(null);
    reload();
  }

  return (
    <>
      <PageHeader title="My batches" subtitle="Edit, dispatch or cancel your harvests." action={<Link href="/dashboard/operator/add-batch" className="btn-primary">Add batch</Link>} />

      {loading ? <TableSkeleton /> : error ? <EmptyState title="Could not load batches" text={error} /> : !data?.length ? (
        <EmptyState title="No batches yet" text="Create your first batch so buyers can pre-order." action={<Link href="/dashboard/operator/add-batch" className="btn-primary">Add batch</Link>} />
      ) : (
        <DataTable
          rows={data}
          rowKey={(b) => b._id}
          columns={[
            { header: "Batch", cell: (b) => (<div className="flex items-center gap-3"><Thumb src={b.image} alt={b.title} /><span className="line-clamp-2 max-w-[14rem] font-semibold text-forest-900">{titleCase(b.title)}</span></div>) },
            { header: "Crop", cell: (b) => b.cropName },
            { header: "Harvest", cell: (b) => formatDate(b.harvestDate) },
            { header: "Sold / Total", cell: (b) => `${b.totalKg - b.availableKg} / ${b.totalKg} kg` },
            { header: "Price", cell: (b) => `${taka(b.pricePerKg)}/kg` },
            { header: "Status", cell: (b) => <StatusBadge value={b.status} /> },
            {
              header: "Actions",
              cell: (b) => (
                <div className="flex min-w-[15rem] flex-col gap-2">
                  <div className="flex items-center gap-1">
                    <Link href={`/dashboard/operator/my-batches/${b._id}`} className="btn-ghost !px-3 !py-1.5 text-xs"><Eye className="h-4 w-4" /> Orders</Link>
                    {b.status === "open" && <button onClick={() => setEditing(b)} className="btn-ghost !px-3 !py-1.5 text-xs"><Pencil className="h-4 w-4" /> Edit</button>}
                    <button onClick={() => setPending({ kind: "delete", batch: b })} className="btn-ghost !px-3 !py-1.5 text-xs text-clay-500" aria-label="Delete batch"><Trash2 className="h-4 w-4" /></button>
                  </div>
                  {b.status === "open" && (
                    <div className="flex gap-2">
                      <button onClick={() => setStatus(b, "dispatched")} className="btn-primary !px-3 !py-1.5 text-xs">Mark Dispatched</button>
                      <button onClick={() => setPending({ kind: "cancel", batch: b })} className="btn-outline !px-3 !py-1.5 text-xs">Cancel Batch</button>
                    </div>
                  )}
                  {b.status === "dispatched" && <div><button onClick={() => setStatus(b, "delivered")} className="btn-primary !px-3 !py-1.5 text-xs">Mark Delivered</button></div>}
                </div>
              ),
            },
          ]}
        />
      )}

      <Modal open={Boolean(editing)} title="Edit batch" onClose={() => setEditing(null)}>
        {editing && user && crops && (
          <BatchForm crops={crops} initial={editing} operator={{ name: user.name, email: user.email, farmName: user.farmName }} submitLabel="Save changes" onSubmit={saveEdit} />
        )}
      </Modal>

      <ConfirmModal
        open={Boolean(pending)}
        danger
        busy={busy}
        title={pending?.kind === "delete" ? "Delete this batch?" : "Cancel this batch?"}
        message={pending?.kind === "delete" ? "A batch with confirmed orders cannot be deleted. This cannot be undone." : "All paid orders on this batch become Refund Pending and buyers will see the batch as cancelled. This cannot be undone."}
        confirmLabel={pending?.kind === "delete" ? "Delete" : "Cancel batch"}
        onConfirm={confirm}
        onClose={() => setPending(null)}
      />
    </>
  );
}
