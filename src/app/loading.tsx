import { LeafMark } from "@/components/ui/Logo";

export default function Loading() {
  return (
    <div className="grid min-h-[50vh] place-items-center" role="status" aria-label="Loading">
      <div className="flex flex-col items-center gap-3">
        <LeafMark className="h-12 w-12 animate-bounce" />
        <p className="text-sm text-muted">Loading the harvest...</p>
      </div>
    </div>
  );
}
