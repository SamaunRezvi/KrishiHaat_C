import Link from "next/link";
import type { Metadata } from "next";
import { Ban } from "lucide-react";

export const metadata: Metadata = { title: "Payment cancelled" };

export default function PaymentCancelPage() {
  return (
    <div className="container-page section">
      <div className="card mx-auto max-w-xl p-8 text-center">
        <Ban className="mx-auto h-14 w-14 text-mango-500" />
        <h1 className="mt-4 text-2xl font-semibold text-forest-900">Payment cancelled</h1>
        <p className="mt-2 text-sm text-muted">You cancelled the payment, so nothing was charged. Your kg was not held.</p>
        <div className="mt-7 flex justify-center gap-3">
          <Link href="/batches" className="btn-primary">Back to batches</Link>
        </div>
      </div>
    </div>
  );
}
