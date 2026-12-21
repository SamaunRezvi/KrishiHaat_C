"use client";

import { useState } from "react";
import SearchBox from "@/components/dashboard/SearchBox";
import PageHeader from "@/components/dashboard/PageHeader";
import DataTable from "@/components/dashboard/DataTable";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useApi } from "@/hooks/useApi";
import { formatDate, taka } from "@/lib/format";
import type { Payment } from "@/lib/types";

const STATUSES = ["all", "VALID", "FAILED", "CANCELLED"] as const;

export default function TransactionsPage() {
  const [status, setStatus] = useState<(typeof STATUSES)[number]>("all");
  const [search, setSearch] = useState("");
  const params = new URLSearchParams();
  if (status !== "all") params.set("status", status);
  if (search) params.set("search", search);
  const { data, loading, error } = useApi<{ payments: Payment[]; totalRevenue: number }>(`/admin/payments?${params.toString()}`);

  return (
    <>
      <PageHeader title="Transactions" subtitle="Every payment record on the platform." />
      {data && (
        <div className="card mb-5 inline-block px-5 py-3">
          <p className="text-xs text-muted">Total valid revenue</p>
          <p className="text-2xl font-bold text-forest-900">{taka(data.totalRevenue)}</p>
        </div>
      )}
      <div className="mb-5"><SearchBox placeholder="Search transaction, buyer or crop" onSearch={setSearch} /></div>
      <div className="mb-5 flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <button key={s} onClick={() => setStatus(s)} className={`rounded-full px-4 py-1.5 text-sm font-medium ${status === s ? "bg-forest-600 text-white" : "bg-white text-forest-700 ring-1 ring-line hover:bg-forest-50"}`}>{s === "all" ? "All" : s}</button>
        ))}
      </div>
      {loading ? <TableSkeleton /> : error || !data ? <EmptyState title="Could not load transactions" text={error} /> : !data.payments.length ? <EmptyState title="No transactions found" /> : (
        <DataTable
          rows={data.payments}
          rowKey={(p) => p._id}
          columns={[
            { header: "Transaction ID", cell: (p) => <span className="break-all font-mono text-xs">{p.tranId}</span> },
            { header: "Buyer", cell: (p) => p.buyerEmail },
            { header: "Operator", cell: (p) => p.operatorEmail },
            { header: "Crop", cell: (p) => p.cropName },
            { header: "Amount", cell: (p) => taka(p.amount) },
            { header: "Method", cell: (p) => p.cardType || "n/a" },
            { header: "Status", cell: (p) => <StatusBadge value={p.status} /> },
            { header: "Date", cell: (p) => formatDate(p.createdAt) },
          ]}
        />
      )}
    </>
  );
}
