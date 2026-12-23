"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";
import { api, errorMessage } from "@/lib/api";
import { DISTRICTS } from "@/lib/constants";
import type { Batch, Crop } from "@/lib/types";

export interface BatchPayload {
  cropId: string;
  title: string;
  titleBn: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  pricePerKg: number;
  minOrderKg: number;
  deliveryCharge: number;
}

interface Props {
  crops: Crop[];
  initial?: Batch;
  operator: { name: string; email: string; farmName?: string };
  submitLabel: string;
  onSubmit: (payload: BatchPayload) => Promise<void>;
}

const toDateInput = (d?: string) => (d ? new Date(d).toISOString().slice(0, 10) : "");

export default function BatchForm({ crops, initial, operator, submitLabel, onSubmit }: Props) {
  const [busy, setBusy] = useState(false);
  const [aiBusy, setAiBusy] = useState(false);
  const [priceBusy, setPriceBusy] = useState(false);
  const [priceTip, setPriceTip] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [description, setDescription] = useState(initial?.description || "");
  const [cropId, setCropId] = useState(initial?.cropId || "");
  const [district, setDistrict] = useState(initial?.district || "");

  const [tomorrow] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0, 10));

  async function writeWithAi(form: HTMLFormElement | null) {
    const crop = crops.find((c) => c._id === cropId);
    if (!crop) return toast.error("Choose a crop first");
    const f = new FormData(form || undefined);
    setAiBusy(true);
    try {
      const res = await api<{ description: string }>("/ai/describe", {
        method: "POST",
        auth: true,
        body: { crop: crop.name, district, quality: String(f.get("title") || ""), notes: description },
      });
      setDescription(res.description);
      toast.success("Description written. Edit it if you like.");
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setAiBusy(false);
    }
  }

  async function suggestPrice() {
    if (!cropId) return toast.error("Choose a crop first");
    setPriceBusy(true);
    try {
      const res = await api<{ suggestion: string }>("/ai/price", { method: "POST", auth: true, body: { cropId, district } });
      setPriceTip(res.suggestion);
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setPriceBusy(false);
    }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const num = (k: string) => Number(f.get(k));
    const v = (k: string) => String(f.get(k) || "").trim();
    const found: Record<string, string> = {};
    if (!cropId) found.cropId = "Choose a crop";
    if (v("title").length < 5) found.title = "Write a title of at least 5 characters";
    if (description.trim().length < 20) found.description = "Write at least 20 characters";
    if (!/^https?:\/\//.test(v("image"))) found.image = "Paste a full image link starting with http";
    if (!district) found.district = "Choose a district";
    if (!v("harvestDate") || new Date(v("harvestDate")).getTime() <= Date.now()) found.harvestDate = "Pick a future harvest date";
    if (!Number.isInteger(num("totalKg")) || num("totalKg") <= 0) found.totalKg = "Enter a whole number above 0";
    if (!(num("pricePerKg") > 0)) found.pricePerKg = "Enter a price above 0";
    if (!Number.isInteger(num("minOrderKg")) || num("minOrderKg") <= 0) found.minOrderKg = "Enter a whole number above 0";
    else if (num("minOrderKg") > num("totalKg")) found.minOrderKg = "Cannot be more than the total kg";
    if (!(num("deliveryCharge") >= 0) || v("deliveryCharge") === "") found.deliveryCharge = "Enter 0 or more";
    setErrors(found);
    if (Object.keys(found).length) return;

    setBusy(true);
    try {
      await onSubmit({
        cropId, title: v("title"), titleBn: v("titleBn"), description: description.trim(), image: v("image"), district,
        harvestDate: v("harvestDate"), totalKg: num("totalKg"), pricePerKg: num("pricePerKg"),
        minOrderKg: num("minOrderKg"), deliveryCharge: num("deliveryCharge"),
      });
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  const err = (k: string) => errors[k] && <p className="error-text">{errors[k]}</p>;

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2" noValidate>
      <div className="sm:col-span-2 grid gap-5 rounded-xl bg-forest-50 p-4 sm:grid-cols-3">
        {[["Operator", operator.name], ["Email", operator.email], ["Farm", operator.farmName || "n/a"]].map(([k, v]) => (
          <div key={k}><p className="text-xs text-muted">{k}</p><p className="truncate text-sm font-medium">{v}</p></div>
        ))}
      </div>

      <div>
        <label className="label" htmlFor="cropId">Crop</label>
        <select id="cropId" value={cropId} onChange={(e) => setCropId(e.target.value)} className="field">
          <option value="" disabled>Select a crop</option>
          {crops.filter((c) => c.isActive || c._id === initial?.cropId).map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        {err("cropId")}
      </div>
      <div>
        <label className="label" htmlFor="district">District</label>
        <select id="district" value={district} onChange={(e) => setDistrict(e.target.value)} className="field">
          <option value="" disabled>Select a district</option>
          {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
        </select>
        {err("district")}
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="title">Title</label>
        <input id="title" name="title" defaultValue={initial?.title} className="field" placeholder="Rajshahi Himsagar Mango, early harvest" />
        {err("title")}
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="titleBn">Title in Bangla (optional)</label>
        <input id="titleBn" name="titleBn" lang="bn" defaultValue={initial?.titleBn} maxLength={120} className="field" placeholder="রাজশাহীর হিমসাগর আম, আগাম ফলন" />
        <p className="mt-1 text-xs text-muted">Shown when a visitor switches the site to Bangla.</p>
      </div>
      <div className="sm:col-span-2">
        <div className="mb-1.5 flex items-center justify-between">
          <label className="label !mb-0" htmlFor="description">Description</label>
          <button type="button" onClick={(e) => writeWithAi(e.currentTarget.form)} disabled={aiBusy} className="btn-ghost !px-3 !py-1.5 text-xs">
            <Sparkles className="h-4 w-4" /> {aiBusy ? "Writing..." : "Write with AI"}
          </button>
        </div>
        <textarea id="description" rows={4} value={description} onChange={(e) => setDescription(e.target.value)} className="field" placeholder="Farm, quality and packing details. Add a few keywords and use Write with AI." />
        {err("description")}
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="image">Image link</label>
        <input id="image" name="image" defaultValue={initial?.image} className="field" placeholder="https://..." />
        {err("image")}
      </div>
      <div>
        <label className="label" htmlFor="harvestDate">Harvest date</label>
        <input id="harvestDate" name="harvestDate" type="date" min={tomorrow} defaultValue={toDateInput(initial?.harvestDate)} className="field" />
        {err("harvestDate")}
      </div>
      <div>
        <label className="label" htmlFor="totalKg">Total kg</label>
        <input id="totalKg" name="totalKg" type="number" min={1} step={1} defaultValue={initial?.totalKg} className="field" />
        {err("totalKg")}
      </div>
      <div>
        <div className="mb-1.5 flex h-5 items-center justify-between">
          <label className="label !mb-0" htmlFor="pricePerKg">Price per kg (BDT)</label>
          <button type="button" onClick={suggestPrice} disabled={priceBusy} className="btn-ghost !px-3 !py-0 text-xs"><Sparkles className="h-4 w-4" /> {priceBusy ? "Thinking..." : "Suggest price"}</button>
        </div>
        <input id="pricePerKg" name="pricePerKg" type="number" min={1} step="any" defaultValue={initial?.pricePerKg} className="field" />
        {priceTip && <p className="mt-2 rounded-xl bg-forest-50 p-3 text-xs leading-relaxed text-forest-700">{priceTip}</p>}
        {err("pricePerKg")}
      </div>
      <div>
        <label className="label" htmlFor="minOrderKg">Minimum order (kg)</label>
        <input id="minOrderKg" name="minOrderKg" type="number" min={1} step={1} defaultValue={initial?.minOrderKg} className="field" />
        {err("minOrderKg")}
      </div>
      <div>
        <label className="label" htmlFor="deliveryCharge">Delivery charge (BDT)</label>
        <input id="deliveryCharge" name="deliveryCharge" type="number" min={0} step="any" defaultValue={initial?.deliveryCharge} className="field" />
        {err("deliveryCharge")}
      </div>
      <div className="sm:col-span-2">
        <button className="btn-primary" disabled={busy}>{busy ? "Saving..." : submitLabel}</button>
      </div>
    </form>
  );
}
