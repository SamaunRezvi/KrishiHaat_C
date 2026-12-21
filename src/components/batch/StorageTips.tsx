"use client";

import { useState } from "react";
import { ChefHat } from "lucide-react";
import { toast } from "sonner";
import { api, errorMessage } from "@/lib/api";
import { useCurrentUser } from "@/hooks/useCurrentUser";

export default function StorageTips({ batchId, crop }: { batchId: string; crop: string }) {
  const { role, loggedIn } = useCurrentUser();
  const [tips, setTips] = useState("");
  const [busy, setBusy] = useState(false);

  if (!loggedIn || role !== "user") return null;

  async function load() {
    setBusy(true);
    try {
      const res = await api<{ tips: string }>("/ai/tips", { method: "POST", auth: true, body: { batchId } });
      setTips(res.tips);
    } catch (e) {
      toast.error(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card mt-6 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-forest-900"><ChefHat className="h-5 w-5 text-forest-500" /> Storage and recipe tips</h2>
        <button onClick={load} disabled={busy} className="btn-outline !px-4 !py-2 text-xs">{busy ? "Asking..." : tips ? "Ask again" : `Get tips for ${crop}`}</button>
      </div>
      {busy && <div className="mt-4 space-y-2" role="status" aria-label="Loading tips">{[0, 1, 2].map((i) => <div key={i} className="h-4 animate-pulse rounded bg-forest-100" />)}</div>}
      {tips && !busy && <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-muted">{tips}</p>}
    </div>
  );
}
