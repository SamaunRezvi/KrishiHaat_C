"use client";

import Link from "next/link";
import { use } from "react";
import { ArrowLeft, Coins, Scale, Users, Weight } from "lucide-react";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/dashboard/StatCard";
import DataTable from "@/components/dashboard/DataTable";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import { TableSkeleton } from "@/components/ui/Skeleton";
import { useApi } from "@/hooks/useApi";
import { taka, titleCase } from "@/lib/format";
import type { Batch, Order } from "@/lib/types";

interface Result {
  batch: Batch;
  orders: Order[];
  summary: { totalOrders: number; kgSold: number; kgLeft: number; revenue: number };
}

export default function BatchOrdersPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data, loading, error } = useApi<Result>(`/batches/${id}/orders`);

  return (
    <>
      <Link href="/dashboard/operator/my-batches" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-forest-700 hover:underline"><ArrowLeft className="h-4 w-4" /> My batches</Link>
      <PageHeader title={data ? titleCase(data.batch.title) : "Batch orders"} subtitle="Buyers who have paid for this batch." />

      {loading ? <TableSkeleton /> : error || !data ? <EmptyState title="Could not load this batch" text={error} /> : (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total Orders" value={data.summary.totalOrders} icon={Users} />
            <StatCard label="Kg Sold" value={`${data.summary.kgSold} kg`} icon={Weight} />
            <StatCard label="Kg Left" value={`${data.summary.kgLeft} kg`} icon={Scale} />
            <StatCard label="Revenue" value={taka(data.summary.revenue)} icon={Coins} />
          </div>
          {!data.orders.length ? <EmptyState title="No buyers yet" text="Orders will appear here once buyers pay." /> : (
            <DataTable
              rows={data.orders}
              rowKey={(o) => o._id}
              columns={[
                { header: "Buyer", cell: (o) => <span className="font-semibold text-forest-900">{o.buyerName}</span> },
                { header: "Phone", cell: (o) => o.buyerPhone },
                { header: "Delivery", cell: (o) => <span className="block max-w-[14rem]">{o.deliveryAddress}, {o.deliveryDistrict}</span> },
                { header: "Kg", cell: (o) => `${o.quantityKg} kg` },
                { header: "Amount", cell: (o) => taka(o.totalAmount) },
                { header: "Order", cell: (o) => <StatusBadge value={o.status} /> },
                { header: "Payment", cell: (o) => <StatusBadge value={o.paymentStatus} /> },
              ]}
            />
          )}
        </>
      )}
    </>
  );
}
