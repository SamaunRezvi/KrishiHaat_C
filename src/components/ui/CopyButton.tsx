"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";

export default function CopyButton({ value, label }: { value: string; label: string }) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} copied`);
    } catch {
      toast.error("Could not copy. Select the text instead.");
    }
  }
  return (
    <button onClick={copy} aria-label={`Copy ${label}`} className="ml-2 inline-grid h-7 w-7 place-items-center rounded-md text-forest-600 hover:bg-forest-100">
      <Copy className="h-4 w-4" />
    </button>
  );
}
