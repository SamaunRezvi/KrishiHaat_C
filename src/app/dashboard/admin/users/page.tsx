"use client";

import { useState } from "react";
import SearchBox from "@/components/dashboard/SearchBox";
import { toast } from "sonner";
import PageHeader from "@/components/dashboard/PageHeader";
import DataTable from "@/components/dashboard/DataTable";
import { Avatar } from "@/components/Navbar";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useApi } from "@/hooks/useApi";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { api, errorMessage } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { AppUser } from "@/lib/types";

const ROLES = ["all", "user", "operator", "admin"] as const;

export default function ManageUsersPage() {
  const [role, setRole] = useState<(typeof ROLES)[number]>("all");
  const [search, setSearch] = useState("");
  const { user: me } = useCurrentUser();
  // One confirm dialog serves both directions: a buyer becoming an admin, or an admin going back to a buyer.
  const [change, setChange] = useState<{ user: AppUser; to: "admin" | "user" } | null>(null);
  const [removing, setRemoving] = useState<AppUser | null>(null);
  const [busy, setBusy] = useState(false);
  const params = new URLSearchParams();
  if (role !== "all") params.set("role", role);
  if (search) params.set("search", search);
  const { data, loading, error, reload } = useApi<AppUser[]>(`/admin/users?${params.toString()}`);

  async function toggle(u: AppUser) {
    try {
      await api(`/admin/users/${u._id}/verify`, { method: "PATCH", auth: true, body: { isVerified: !u.isVerified } });
      toast.success(u.isVerified ? `${u.name} is unverified` : `${u.name} is verified`);
      reload();
    } catch (e) {
      toast.error(errorMessage(e));
    }
  }

  async function changeRole() {
    if (!change) return;
    const { user: u, to } = change;
    setBusy(true);
    try {
      await api(`/admin/users/${u._id}/${to === "admin" ? "make-admin" : "remove-admin"}`, { method: "PATCH", auth: true });
      toast.success(to === "admin" ? `${u.name} is now an admin` : `${u.name} is a buyer again`);
      setChange(null);
      reload();
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  async function deleteUser() {
    if (!removing) return;
    setBusy(true);
    try {
      await api(`/admin/users/${removing._id}`, { method: "DELETE", auth: true });
      toast.success(`${removing.name} was deleted`);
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
      <PageHeader title="Manage users" subtitle="Verify operators so they can post batches. Nobody can register as an admin: give an existing buyer account admin access here, or remove it from another admin." />
      <div className="mb-5"><SearchBox placeholder="Search name, email or farm" onSearch={setSearch} /></div>
      <div className="mb-5 flex flex-wrap gap-2">
        {ROLES.map((r) => (
          <button key={r} onClick={() => setRole(r)} className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize ${role === r ? "bg-forest-600 text-white" : "bg-white text-forest-700 ring-1 ring-line hover:bg-forest-50"}`}>{r}</button>
        ))}
      </div>
      {loading ? <TableSkeleton /> : error ? <EmptyState title="Could not load users" text={error} /> : !data?.length ? <EmptyState title="No users found" /> : (
        <DataTable
          rows={data}
          rowKey={(u) => u._id}
          columns={[
            { header: "User", cell: (u) => (<div className="flex items-center gap-3"><span className="block h-10 w-10 overflow-hidden rounded-full"><Avatar name={u.name} image={u.image} /></span><div><p className="font-semibold text-forest-900">{u.name}</p><p className="text-xs text-muted">{u.email}</p></div></div>) },
            { header: "Role", cell: (u) => <span className="capitalize">{u.role}</span> },
            { header: "District", cell: (u) => u.district || "n/a" },
            { header: "Joined", cell: (u) => formatDate(u.createdAt) },
            { header: "Verification", cell: (u) => (u.role === "operator" ? <StatusBadge value={u.isVerified ? "verified" : "unverified"} /> : <span className="text-muted">n/a</span>) },
            { header: "Action", cell: (u) => (<div className="flex flex-wrap items-center gap-2">{u.role === "operator" ? (
              <button onClick={() => toggle(u)} className={u.isVerified ? "btn-outline !px-3 !py-1.5 text-xs" : "btn-primary !px-3 !py-1.5 text-xs"}>{u.isVerified ? "Unverify" : "Verify"}</button>
            ) : u.role === "user" ? (
              <button onClick={() => setChange({ user: u, to: "admin" })} className="btn-outline !px-3 !py-1.5 text-xs">Make admin</button>
            ) : u.email === me?.email ? (
              <span className="text-xs text-muted">You</span>
            ) : (
              <button onClick={() => setChange({ user: u, to: "user" })} className="btn-outline !px-3 !py-1.5 text-xs !text-red-600 [.dark_&]:!text-red-400">Remove admin</button>
            )}
            {u.role !== "admin" && (
              <button onClick={() => setRemoving(u)} className="btn-outline !px-3 !py-1.5 text-xs !text-red-600 [.dark_&]:!text-red-400">Delete</button>
            )}</div>) },
          ]}
        />
      )}
      <ConfirmModal
        open={Boolean(change)}
        busy={busy}
        danger={change?.to === "user"}
        title={change?.to === "user" ? `Remove admin access from ${change.user.name}?` : `Make ${change?.user.name} an admin?`}
        message={
          change?.to === "user"
            ? `${change.user.email} goes back to a buyer account and loses the admin dashboard. Their admin notifications are cleared.`
            : `${change?.user.email} will get full admin access: crops, users, all batches and transactions. Their buyer notifications are cleared.`
        }
        confirmLabel={change?.to === "user" ? "Remove admin" : "Make admin"}
        onConfirm={changeRole}
        onClose={() => setChange(null)}
      />
      <ConfirmModal
        open={Boolean(removing)}
        busy={busy}
        danger
        title={`Delete ${removing?.name}?`}
        message={`${removing?.email} and its sign in records are removed for good. Accounts with orders, payments or batches are kept.`}
        confirmLabel="Delete"
        onConfirm={deleteUser}
        onClose={() => setRemoving(null)}
      />
    </>
  );
}
