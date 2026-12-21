import Link from "next/link";
import type { Metadata } from "next";
import { XCircle } from "lucide-react";

export const metadata: Metadata = { title: "Payment failed" };

export default function PaymentFailPage() {
  return (
    <div className="container-page section">
      <div className="card mx-auto max-w-xl p-8 text-center">
        <XCircle className="mx-auto h-14 w-14 text-clay-500" />
        <h1 className="mt-4 text-2xl font-semibold text-forest-900">Payment failed</h1>
        <p className="mt-2 text-sm text-muted">Nothing was charged and your order was not confirmed. You can go back to the batch and try again.</p>
        <div className="mt-7 flex justify-center gap-3">
          <Link href="/batches" className="btn-primary">Back to batches</Link>
          <Link href="/dashboard/user/payments" className="btn-outline">Payment history</Link>
        </div>
      </div>
    </div>
  );
}
