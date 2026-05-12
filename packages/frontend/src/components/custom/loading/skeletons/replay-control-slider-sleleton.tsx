import { Skeleton } from "@/components/ui/skeleton";

export function ReplayControlSliderSkeleton() {
  return (
    <div className="flex gap-4 items-center">
      <Skeleton className="h-9 w-12 rounded-md" />

      {/* Elapsed time in hh:mm:ss format */}
      <Skeleton className="min-w-[70px] max-w-[70px] h-5" />

      <Skeleton className="w-full h-2 rounded-full" />

      {/* Remaining time in hh:mm:ss format */}
      <Skeleton className="min-w-[70px] max-w-[70px] h-5" />
    </div>
  );
}
