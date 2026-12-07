import { Skeleton } from "@/components/ui/Skeleton";

export function ChartFallback() {
  return (
    <div className="space-y-2" aria-label="Loading chart">
      <Skeleton className="h-6 w-1/3" />
      <Skeleton className="h-48 w-full" />
    </div>
  );
}
