import { Skeleton } from "@/components/ui/Skeleton";

export default function BatchLoading() {
  return (
    <div className="container-page section grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-4">
        <Skeleton className="aspect-[16/10] w-full rounded-3xl" />
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-20 w-full" />
      </div>
      <Skeleton className="h-96 w-full" />
    </div>
  );
}
