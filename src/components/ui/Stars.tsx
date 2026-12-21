import { Star } from "lucide-react";

// Read-only stars for an average, rounded to the nearest half is not needed here.
export default function Stars({ value, size = "h-4 w-4" }: { value: number; size?: string }) {
  return (
    <span className="inline-flex" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`${size} ${n <= Math.round(value) ? "fill-mango-500 text-mango-500" : "text-line"}`} />
      ))}
    </span>
  );
}
