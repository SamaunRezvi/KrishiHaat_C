"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { toast } from "sonner";
import { api, errorMessage } from "@/lib/api";
import { DISTRICTS } from "@/lib/constants";
import { harvestPassed, taka } from "@/lib/format";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import type { Batch } from "@/lib/types";

export default function OrderPanel({ batch }: { batch: Batch }) {
  const pathname = usePathname();
  const { user, role, loading } = useCurrentUser();
  const [qty, setQty] = useState(String(batch.minOrderKg));
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const soldOut = batch.availableKg <= 0;
  const closed = batch.status !== "open";
  const passed = harvestPassed(batch.harvestDate);
  const blockReason = soldOut
    ? "This batch is sold out."
    : closed
      ? `This batch is ${batch.status} and no longer takes orders.`
      : passed
        ? "Orders closed on the harvest date."
        : "";

  const kg = Number(qty);
  const kgValid = Number.isInteger(kg) && kg >= batch.minOrderKg && kg <= batch.availableKg;
  const total = kgValid ? kg * batch.pricePerKg + batch.deliveryCharge : 0;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const phone = String(f.get("phone") || "").trim();
    const district = String(f.get("district") || "");
    const address = String(f.get("address") || "").trim();
    const found: Record<string, string> = {};
    if (!Number.isInteger(kg)) found.qty = "Enter a whole number of kg";
    else if (kg < batch.minOrderKg) found.qty = `The minimum order is ${batch.minOrderKg} kg`;
    else if (kg > batch.availableKg) found.qty = `Only ${batch.availableKg} kg is left`;
    if (!/^(\+?88)?01[3-9]\d{8}$/.test(phone.replace(/[\s-]/g, ""))) found.phone = "Enter a valid mobile number";
    if (!district) found.district = "Choose the delivery district";
    if (address.length < 6) found.address = "Enter the full delivery address";
    setErrors(found);
    if (Object.keys(found).length) return;

    setBusy(true);
    try {
      const res = await api<{ gatewayUrl: string }>("/orders", {
        method: "POST",
        auth: true,
        body: { batchId: batch._id, quantityKg: kg, buyerPhone: phone, deliveryDistrict: district, deliveryAddress: address },
      });
      toast.success("Order saved. Taking you to the payment page");
      window.location.href = res.gatewayUrl;
    } catch (err) {
      toast.error(errorMessage(err));
      setBusy(false);
    }
  }

  const shell = (children: React.ReactNode) => (
    <div className="card p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-forest-900">Pre-order this batch</h2>
      {children}
    </div>
  );

  if (loading) return shell(<div className="mt-5 h-40 animate-pulse rounded-xl bg-forest-100" />);

  if (blockReason) {
    return shell(
      <>
        <p className="mt-3 rounded-xl bg-mango-100 px-4 py-3 text-sm text-mango-600">{blockReason}</p>
        <button className="btn-primary mt-5 w-full" disabled>Pre-order Now</button>
      </>,
    );
  }

  if (!user) {
    return shell(
      <>
        <p className="mt-3 text-sm text-muted">Log in as a buyer to place a pre-order for this batch.</p>
        <Link href={`/login?next=${encodeURIComponent(pathname)}`} className="btn-primary mt-5 w-full">Login to Pre-order</Link>
      </>,
    );
  }

  if (role !== "user") {
    return shell(
      <>
        <p className="mt-3 text-sm text-muted">Only buyers can place orders.</p>
        <button className="btn-primary mt-5 w-full" disabled>Pre-order Now</button>
      </>,
    );
  }

  return shell(
    <form onSubmit={onSubmit} className="mt-5 space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <div>
          <label className="label" htmlFor="o-name">Name</label>
          <input id="o-name" className="field" value={user.name} readOnly disabled />
        </div>
        <div>
          <label className="label" htmlFor="o-email">Email</label>
          <input id="o-email" className="field" value={user.email} readOnly disabled />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="phone">Phone</label>
        <input id="phone" name="phone" type="tel" defaultValue={user.phone || ""} className="field" placeholder="01712345678" />
        {errors.phone && <p className="error-text">{errors.phone}</p>}
      </div>
      <div>
        <label className="label" htmlFor="district">Delivery district</label>
        <select id="district" name="district" defaultValue={user.district || ""} className="field">
          <option value="" disabled>Select a district</option>
          {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
        </select>
        {errors.district && <p className="error-text">{errors.district}</p>}
      </div>
      <div>
        <label className="label" htmlFor="address">Delivery address</label>
        <textarea id="address" name="address" rows={2} className="field" />
        {errors.address && <p className="error-text">{errors.address}</p>}
      </div>
      <div>
        <label className="label" htmlFor="qty">Quantity (kg)</label>
        <input id="qty" type="number" inputMode="numeric" min={batch.minOrderKg} max={batch.availableKg} step={1} value={qty} onChange={(e) => setQty(e.target.value)} className="field" />
        <p className="mt-1 text-xs text-muted">Minimum {batch.minOrderKg} kg, up to {batch.availableKg} kg</p>
        {errors.qty && <p className="error-text">{errors.qty}</p>}
      </div>

      <div className="rounded-xl bg-forest-50 p-4 text-sm">
        <div className="flex justify-between"><span className="text-muted">{kgValid ? kg : 0} kg x {taka(batch.pricePerKg)}</span><span>{taka(kgValid ? kg * batch.pricePerKg : 0)}</span></div>
        <div className="mt-1 flex justify-between"><span className="text-muted">Delivery charge</span><span>{taka(batch.deliveryCharge)}</span></div>
        <div className="mt-3 flex justify-between border-t border-forest-100 pt-3 text-base font-bold text-forest-900"><span>Total</span><span>{taka(total)}</span></div>
      </div>

      <button className="btn-primary w-full" disabled={busy}>{busy ? "Starting payment..." : "Pre-order Now"}</button>
      <p className="text-center text-xs text-muted">You pay securely with SSLCommerz. The total is confirmed on our server.</p>
    </form>,
  );
}
