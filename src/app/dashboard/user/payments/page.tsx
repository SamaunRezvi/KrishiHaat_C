"use client";

import PageHeader from "@/components/dashboard/PageHeader";
import DataTable from "@/components/dashboard/DataTable";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useApi } from "@/hooks/useApi";
import { formatDate, taka } from "@/lib/format";
import type { Payment } from "@/lib/types";

export default function PaymentHistoryPage() {
  const { data, loading, error } = useApi<Payment[]>("/payments/my");

  return (
    <>
      <PageHeader title="Payment history" subtitle="Every payment attempt, including the ones that failed." />
      {loading ? <TableSkeleton /> : error ? <EmptyState title="Could not load payments" text={error} /> : !data?.length ? (
        <EmptyState title="No payments yet" text="Your payment records will show up here after your first pre-order." />
      ) : (
        <DataTable
          rows={data}
          rowKey={(p) => p._id}
          columns={[
            { header: "Crop", cell: (p) => <span className="font-semibold text-forest-900">{p.cropName}</span> },
            { header: "Amount", cell: (p) => taka(p.amount) },
            { header: "Transaction ID", cell: (p) => <span className="break-all font-mono text-xs">{p.tranId}</span> },
            { header: "Method", cell: (p) => p.cardType || "n/a" },
            { header: "Status", cell: (p) => <StatusBadge value={p.status} /> },
            { header: "Date", cell: (p) => formatDate(p.createdAt) },
          ]}
        />
      )}
    </>
  );
}
