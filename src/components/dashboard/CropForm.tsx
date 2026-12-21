"use client";

import { useState } from "react";
import { toast } from "sonner";
import { errorMessage } from "@/lib/api";
import { CATEGORIES } from "@/lib/constants";
import type { Crop } from "@/lib/types";

export type CropPayload = Pick<Crop, "name" | "category" | "image" | "season" | "description">;

export default function CropForm({ initial, onSubmit }: { initial?: Crop; onSubmit: (p: CropPayload) => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) || "").trim();
    const found: Record<string, string> = {};
    if (v("name").length < 2) found.name = "Enter the crop name";
    if (!v("category")) found.category = "Choose a category";
    if (!/^https?:\/\//.test(v("image"))) found.image = "Paste a full image link starting with http";
    if (!v("season")) found.season = "Enter the season, like May to July";
    setErrors(found);
    if (Object.keys(found).length) return;

    setBusy(true);
    try {
      await onSubmit({ name: v("name"), category: v("category"), image: v("image"), season: v("season"), description: v("description") });
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div>
        <label className="label" htmlFor="c-name">Name</label>
        <input id="c-name" name="name" defaultValue={initial?.name} className="field" />
        {errors.name && <p className="error-text">{errors.name}</p>}
      </div>
      <div>
        <label className="label" htmlFor="c-cat">Category</label>
        <select id="c-cat" name="category" defaultValue={initial?.category || ""} className="field">
          <option value="" disabled>Select a category</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        {errors.category && <p className="error-text">{errors.category}</p>}
      </div>
      <div>
        <label className="label" htmlFor="c-img">Image link</label>
        <input id="c-img" name="image" defaultValue={initial?.image} className="field" placeholder="https://..." />
        {errors.image && <p className="error-text">{errors.image}</p>}
      </div>
      <div>
        <label className="label" htmlFor="c-season">Season</label>
        <input id="c-season" name="season" defaultValue={initial?.season} className="field" placeholder="May to July" />
        {errors.season && <p className="error-text">{errors.season}</p>}
      </div>
      <div>
        <label className="label" htmlFor="c-desc">Description</label>
        <textarea id="c-desc" name="description" rows={3} defaultValue={initial?.description} className="field" />
      </div>
      <button className="btn-primary w-full" disabled={busy}>{busy ? "Saving..." : initial ? "Save crop" : "Add crop"}</button>
    </form>
  );
}
