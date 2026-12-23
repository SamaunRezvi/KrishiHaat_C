"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import Modal from "@/components/ui/Modal";
import { api, errorMessage } from "@/lib/api";
import { titleCase } from "@/lib/format";
import type { Order } from "@/lib/types";

export default function ReviewModal({ order, onClose, onSaved }: { order: Order | null; onClose: () => void; onSaved: () => void }) {
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!order) return;
    if (!rating) return toast.error("Pick a star rating first");
    setBusy(true);
    try {
      await api(`/orders/${order._id}/review`, { method: "POST", auth: true, body: { rating, review: text } });
      toast.success("Thanks for your review");
      setRating(0);
      setText("");
      onSaved();
      onClose();
    } catch (err) {
      toast.error(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal open={Boolean(order)} title="Rate this harvest" onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <p className="text-sm text-muted">{order && titleCase(order.batchTitle)} from {order?.farmName}</p>
        <div className="flex gap-1" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? "s" : ""}`} onClick={() => setRating(n)}>
              <Star className={`h-9 w-9 ${n <= rating ? "fill-mango-500 text-mango-500" : "text-line"}`} />
            </button>
          ))}
        </div>
        <div>
          <label className="label" htmlFor="review">Short review (optional)</label>
          <textarea id="review" rows={3} maxLength={400} value={text} onChange={(e) => setText(e.target.value)} className="field" placeholder="How was the freshness and packing?" />
        </div>
        <button className="btn-primary w-full" disabled={busy}>{busy ? "Saving..." : "Submit review"}</button>
      </form>
    </Modal>
  );
}
