"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, TriangleAlert } from "lucide-react";
import CopyButton from "@/components/ui/CopyButton";
import { api, errorMessage } from "@/lib/api";
import { formatDate, taka, titleCase } from "@/lib/format";
import type { Order } from "@/lib/types";

export default function SuccessView() {
  const params = useSearchParams();
  const tranId = params.get("tranId");
  const soldOut = params.get("soldOut") === "1";
  const [order, setOrder] = useState<Order | null>(null);
  const [fetchError, setFetchError] = useState("");
  const error = tranId ? fetchError : "No transaction found";

  useEffect(() => {
    if (!tranId) return;
    api<Order>(`/orders/tran/${encodeURIComponent(tranId)}`, { auth: true })
      .then(setOrder)
      .catch((e) => setFetchError(errorMessage(e)));
  }, [tranId]);

  return (
    <div className="container-page section">
      <div className="card mx-auto max-w-xl p-8 text-center">
        {soldOut ? (
          <>
            <TriangleAlert className="mx-auto h-14 w-14 text-mango-500" />
            <h1 className="mt-4 text-2xl font-semibold text-forest-900">Payment received, but the batch just sold out</h1>
            <p className="mt-2 text-sm text-muted">Someone else took the last kg a moment before you. Your order is cancelled and your payment is marked as refund pending.</p>
          </>
        ) : (
          <>
            <CheckCircle2 className="mx-auto h-14 w-14 text-forest-500" />
            <h1 className="mt-4 text-2xl font-semibold text-forest-900">Payment successful</h1>
            <p className="mt-2 text-sm text-muted">Your pre-order is confirmed. The farmer will dispatch it after harvest.</p>
          </>
        )}

        {error && <p className="mt-6 text-sm text-clay-500">{error}</p>}
        {order && (
          <dl className="mt-6 space-y-3 rounded-xl bg-forest-50 p-5 text-left text-sm">
            {[
              ["Batch", titleCase(order.batchTitle)],
              ["Quantity", `${order.quantityKg} kg`],
              ["Amount", taka(order.totalAmount)],
              ["Harvest date", formatDate(order.harvestDate)],
              ["Transaction ID", order.tranId],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4">
                <dt className="text-muted">{k}</dt>
                <dd className="break-all text-right font-medium text-forest-900">{v}{k === "Transaction ID" && <CopyButton value={v} label="Transaction ID" />}</dd>
              </div>
            ))}
          </dl>
        )}
        <Link href="/dashboard/user/orders" className="btn-primary mt-7">My Orders</Link>
      </div>
    </div>
  );
}
