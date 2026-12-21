import { Suspense } from "react";
import type { Metadata } from "next";
import SuccessView from "./SuccessView";

export const metadata: Metadata = { title: "Payment result" };

export default function PaymentSuccessPage() {
  return (
    <Suspense>
      <SuccessView />
    </Suspense>
  );
}
