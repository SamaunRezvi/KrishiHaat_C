"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import PageHeader from "@/components/dashboard/PageHeader";
import DataTable from "@/components/dashboard/DataTable";
import Thumb from "@/components/dashboard/Thumb";
import CropForm, { type CropPayload } from "@/components/dashboard/CropForm";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import Modal from "@/components/ui/Modal";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useApi } from "@/hooks/useApi";
import { api, errorMessage } from "@/lib/api";
import type { Crop } from "@/lib/types";

export default function ManageCropsPage() {
  const { data, loading, error, reload } = useApi<Crop[]>("/crops");
  const [editing, setEditing] = useState<Crop | "new" | null>(null);
  const [deleting, setDeleting] = useState<Crop | null>(null);
  const [busy, setBusy] = useState(false);

  async function save(payload: CropPayload) {
    if (editing === "new") {
      await api("/crops", { method: "POST", auth: true, body: payload });
      toast.success("Crop added");
    } else if (editing) {
      await api(`/crops/${editing._id}`, { method: "PATCH", auth: true, body: payload });
      toast.success("Crop updated");
    }
    setEditing(null);
    reload();
  }

  async function toggle(c: Crop) {
    try {
      await api(`/crops/${c._id}`, { method: "PATCH", auth: true, body: { isActive: !c.isActive } });
      toast.success(c.isActive ? `${c.name} deactivated` : `${c.name} activated`);
      reload();
    } catch (e) {
      toast.error(errorMessage(e));
    }
  }

  async function remove() {
    if (!deleting) return;
    setBusy(true);
    try {
      await api(`/crops/${deleting._id}`, { method: "DELETE", auth: true });
      toast.success("Crop deleted");
      setDeleting(null);
      reload();
    } catch (e) {
      // The server refuses when a batch uses the crop.
      toast.error(errorMessage(e));
      setDeleting(null);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="Manage crops" subtitle="The master list operators create batches from." action={<button className="btn-primary" onClick={() => setEditing("new")}><Plus className="h-4 w-4" /> Add crop</button>} />
      {loading ? <TableSkeleton /> : error ? <EmptyState title="Could not load crops" text={error} /> : !data?.length ? (
        <EmptyState title="No crops yet" text="Add the first crop so operators can create batches." action={<button className="btn-primary" onClick={() => setEditing("new")}>Add crop</button>} />
      ) : (
        <DataTable
          rows={data}
          rowKey={(c) => c._id}
          columns={[
            { header: "Crop", cell: (c) => (<div className="flex items-center gap-3"><Thumb src={c.image} alt={c.name} /><span className="font-semibold text-forest-900">{c.name}</span></div>) },
            { header: "Category", cell: (c) => c.category },
            { header: "Season", cell: (c) => c.season },
            { header: "Status", cell: (c) => <StatusBadge value={c.isActive ? "active" : "inactive"} /> },
            { header: "Actions", cell: (c) => (
              <div className="flex flex-wrap items-center gap-2">
                <button onClick={() => setEditing(c)} className="btn-ghost !px-3 !py-1.5 text-xs"><Pencil className="h-4 w-4" /> Edit</button>
                <button onClick={() => toggle(c)} className="btn-outline !px-3 !py-1.5 text-xs">{c.isActive ? "Deactivate" : "Activate"}</button>
                <button onClick={() => setDeleting(c)} className="btn-ghost !px-3 !py-1.5 text-xs text-clay-500" aria-label={`Delete ${c.name}`}><Trash2 className="h-4 w-4" /></button>
              </div>
            ) },
          ]}
        />
      )}
      <Modal open={Boolean(editing)} title={editing === "new" ? "Add crop" : "Edit crop"} onClose={() => setEditing(null)}>
        {editing && <CropForm initial={editing === "new" ? undefined : editing} onSubmit={save} />}
      </Modal>
      <ConfirmModal open={Boolean(deleting)} danger busy={busy} title={`Delete ${deleting?.name}?`} message="A crop used by any batch cannot be deleted. Deactivate it instead." confirmLabel="Delete" onConfirm={remove} onClose={() => setDeleting(null)} />
    </>
  );
}
