"use client";

import { useState } from "react";
import SearchBox from "@/components/dashboard/SearchBox";
import { toast } from "sonner";
import PageHeader from "@/components/dashboard/PageHeader";
import DataTable from "@/components/dashboard/DataTable";
import { Avatar } from "@/components/Navbar";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useApi } from "@/hooks/useApi";
import { api, errorMessage } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { AppUser } from "@/lib/types";

const ROLES = ["all", "user", "operator", "admin"] as const;

export default function ManageUsersPage() {
  const [role, setRole] = useState<(typeof ROLES)[number]>("all");
  const [search, setSearch] = useState("");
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

  return (
    <>
      <PageHeader title="Manage users" subtitle="Verify operators so they can post batches." />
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
            { header: "Action", cell: (u) => u.role === "operator" ? (
              <button onClick={() => toggle(u)} className={u.isVerified ? "btn-outline !px-3 !py-1.5 text-xs" : "btn-primary !px-3 !py-1.5 text-xs"}>{u.isVerified ? "Unverify" : "Verify"}</button>
            ) : null },
          ]}
        />
      )}
    </>
  );
}
