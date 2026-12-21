import { CardGridSkeleton } from "@/components/ui/Skeleton";

export default function BatchesLoading() {
  return (
    <div className="container-page section">
      <CardGridSkeleton count={9} />
    </div>
  );
}
