"use client";

import { Boxes, Coins, PackageOpen, Weight } from "lucide-react";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/dashboard/StatCard";
import VerifyBanner from "@/components/dashboard/VerifyBanner";
import EmptyState from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useApi } from "@/hooks/useApi";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { taka } from "@/lib/format";

interface Stats {
  totalBatches: number;
  openBatches: number;
  kgSold: number;
  revenue: number;
}

export default function OperatorOverview() {
  const { user } = useCurrentUser();
  const { data, loading, error } = useApi<Stats>("/operator/stats");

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
    </>
  );
}
