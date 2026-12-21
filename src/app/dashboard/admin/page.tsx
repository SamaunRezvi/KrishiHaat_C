"use client";

import { BarChart, Bar, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Boxes, Coins, UserCheck, Users } from "lucide-react";
import PageHeader from "@/components/dashboard/PageHeader";
import StatCard from "@/components/dashboard/StatCard";
import EmptyState from "@/components/ui/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { useApi } from "@/hooks/useApi";
import { taka } from "@/lib/format";

interface Stats {
  totalUsers: number;
  totalOperators: number;
  pendingOperators: number;
  totalBatches: number;
  totalRevenue: number;
  revenueByCategory: { category: string; revenue: number }[];
  ordersPerMonth: { month: string; orders: number }[];
}

export default function AdminOverview() {
  const { data, loading, error } = useApi<Stats>("/admin/stats");

  return (
    <>
      <PageHeader title="Platform overview" subtitle="Live numbers from the whole platform." />
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-28" />)}</div>
      ) : error || !data ? (
        <EmptyState title="Could not load analytics" text={error} />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total Users" value={data.totalUsers} icon={Users} />
            <StatCard label="Total Operators" value={data.totalOperators} hint={`${data.pendingOperators} waiting for verification`} icon={UserCheck} />
            <StatCard label="Total Batches" value={data.totalBatches} icon={Boxes} />
            <StatCard label="Total Revenue" value={taka(data.totalRevenue)} icon={Coins} />
          </div>
          <div className="card mt-8 p-5">
            <h2 className="text-lg font-semibold text-forest-900">Revenue by crop category</h2>
            {data.revenueByCategory.length ? (
              <div className="mt-4 h-72 w-full [&_.recharts-cartesian-grid_line]:stroke-[var(--color-line)] [&_.recharts-text]:fill-[var(--color-muted)]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.revenueByCategory}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
                    <Tooltip formatter={(v) => taka(Number(v))} cursor={{ fill: "rgba(47,125,79,0.12)" }} contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-line)", borderRadius: 12 }} />
                    <Bar dataKey="revenue" name="Revenue" fill="#2f7d4f" radius={[8, 8, 0, 0]} isAnimationActive={false} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="mt-4 text-sm text-muted">No paid orders yet, so there is nothing to chart.</p>
            )}
          </div>
          <div className="card mt-6 p-5">
            <h2 className="text-lg font-semibold text-forest-900">Paid orders per month</h2>
            {data.ordersPerMonth.length ? (
              <div className="mt-4 h-64 w-full [&_.recharts-cartesian-grid_line]:stroke-[var(--color-line)] [&_.recharts-text]:fill-[var(--color-muted)]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.ordersPerMonth}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                    <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-line)", borderRadius: 12 }} />
                    <Line type="monotone" dataKey="orders" name="Orders" stroke="#e89a16" strokeWidth={3} dot={{ r: 4 }} isAnimationActive={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="mt-4 text-sm text-muted">Orders will be charted by month once buyers start paying.</p>
            )}
          </div>
        </>
      )}
    </>
  );
}
