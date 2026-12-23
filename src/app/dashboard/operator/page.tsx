"use client";

import { Boxes, Coins, PackageOpen, Weight } from "lucide-react";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/dashboard/StatCard";
import VerifyBanner from "@/components/dashboard/VerifyBanner";
import DataTable from "@/components/dashboard/DataTable";
import StatusBadge from "@/components/ui/StatusBadge";
import EmptyState from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useApi } from "@/hooks/useApi";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { formatDate, taka, titleCase } from "@/lib/format";
import type { Order } from "@/lib/types";

interface Stats {
  totalBatches: number;
  openBatches: number;
  kgSold: number;
  revenue: number;
}

export default function OperatorOverview() {
  const { user } = useCurrentUser();
  const { data, loading, error } = useApi<Stats>("/operator/stats");
  const { data: recent } = useApi<Order[]>("/operator/recent-orders");

  return (
    <>
      {user && !user.isVerified && <VerifyBanner />}
      <PageHeader title="Operator overview" subtitle={user?.farmName ? `${user.farmName}` : "Your harvest at a glance."} />
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-28" />)}</div>
      ) : error || !data ? (
        <EmptyState title="Could not load your stats" text={error} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total Batches" value={data.totalBatches} icon={Boxes} />
          <StatCard label="Open Batches" value={data.openBatches} icon={PackageOpen} />
          <StatCard label="Total Kg Sold" value={`${data.kgSold} kg`} icon={Weight} />
          <StatCard label="Total Revenue" value={taka(data.revenue)} icon={Coins} />
        </div>
      )}

      {recent && recent.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-3 text-lg font-semibold text-forest-900">Recent orders</h2>
          <DataTable
            rows={recent}
            rowKey={(o) => o._id}
            columns={[
              { header: "Buyer", cell: (o) => <span className="font-semibold text-forest-900">{o.buyerName}</span> },
              { header: "Batch", cell: (o) => <span className="line-clamp-1 max-w-[16rem]">{titleCase(o.batchTitle)}</span> },
              { header: "Kg", cell: (o) => `${o.quantityKg} kg` },
              { header: "Amount", cell: (o) => taka(o.totalAmount) },
              { header: "Status", cell: (o) => <StatusBadge value={o.status} /> },
              { header: "Date", cell: (o) => formatDate(o.createdAt) },
            ]}
          />
        </div>
      )}
    </>
  );
}
