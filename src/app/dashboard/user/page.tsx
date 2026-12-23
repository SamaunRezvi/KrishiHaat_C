"use client";

import Link from "next/link";
import { Coins, PackageCheck, ShoppingBasket, Weight } from "lucide-react";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/dashboard/StatCard";
import DataTable from "@/components/dashboard/DataTable";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useApi } from "@/hooks/useApi";
import { formatDate, taka, titleCase } from "@/lib/format";
import type { Order } from "@/lib/types";

export default function UserOverview() {
  const { data: orders, loading, error } = useApi<Order[]>("/orders/my");

  if (loading) return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-28" />)}</div>;
  if (error) return <EmptyState title="Could not load your overview" text={error} />;

  const list = orders || [];
  const kept = list.filter((o) => o.paymentStatus === "paid" && o.status !== "cancelled");
  const active = list.filter((o) => ["confirmed", "dispatched"].includes(o.status));

  return (
    <>
      <PageHeader title="My overview" subtitle="A quick look at your pre-orders." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Orders" value={list.length} icon={ShoppingBasket} />
        <StatCard label="Active Orders" value={active.length} hint="Confirmed and dispatched" icon={PackageCheck} />
        <StatCard label="Total Kg Purchased" value={`${kept.reduce((s, o) => s + o.quantityKg, 0)} kg`} icon={Weight} />
        <StatCard label="Total Spent" value={taka(kept.reduce((s, o) => s + o.totalAmount, 0))} icon={Coins} />
      </div>
      {list.length > 0 && (
        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-forest-900">Latest orders</h2>
            <Link href="/dashboard/user/orders" className="text-sm font-medium text-forest-700 hover:underline">See all</Link>
          </div>
          <DataTable
            rows={list.slice(0, 5)}
            rowKey={(o) => o._id}
            columns={[
              { header: "Batch", cell: (o) => <span className="line-clamp-1 max-w-[18rem] font-semibold text-forest-900">{titleCase(o.batchTitle)}</span> },
              { header: "Kg", cell: (o) => `${o.quantityKg} kg` },
              { header: "Total", cell: (o) => taka(o.totalAmount) },
              { header: "Harvest", cell: (o) => formatDate(o.harvestDate) },
              { header: "Status", cell: (o) => <StatusBadge value={o.status} /> },
            ]}
          />
        </div>
      )}
      {!list.length && (
        <div className="mt-8">
          <EmptyState title="No orders yet" text="Pick a harvest and place your first pre-order." action={<Link href="/batches" className="btn-primary">Browse Harvests</Link>} />
        </div>
      )}
    </>
  );
}
