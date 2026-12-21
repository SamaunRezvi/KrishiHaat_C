import { Badge } from "@/components/ui/badge";

const STYLES: Record<string, string> = {
  open: "bg-forest-100 text-forest-700",
  confirmed: "bg-forest-100 text-forest-700",
  paid: "bg-forest-100 text-forest-700",
  valid: "bg-forest-100 text-forest-700",
  active: "bg-forest-100 text-forest-700",
  verified: "bg-forest-100 text-forest-700",
  dispatched: "bg-sky-100 text-sky-800",
  delivered: "bg-indigo-100 text-indigo-800",
  pending: "bg-mango-100 text-mango-600",
  unpaid: "bg-mango-100 text-mango-600",
  "refund pending": "bg-orange-100 text-orange-800",
  cancelled: "bg-stone-200 text-stone-700",
  inactive: "bg-stone-200 text-stone-700",
  failed: "bg-red-100 text-red-800",
  unverified: "bg-mango-100 text-mango-600",
};


// One colour per status, used the same way in every dashboard.
export default function StatusBadge({ value }: { value: string }) {
  const label = value.replace(/_/g, " ");
  const style = STYLES[label.toLowerCase()] || "bg-stone-100 text-stone-700";
  return (
    <Badge variant="secondary" className={`whitespace-nowrap border-transparent px-2.5 py-1 font-semibold capitalize ${style}`}>
      {label}
    </Badge>
  );
}
