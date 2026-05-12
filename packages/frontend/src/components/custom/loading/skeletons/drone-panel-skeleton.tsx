import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

export function DronePanelSkeleton() {
  const skelly = (
    <Card className="w-full max-w-sm min-w-xs border-l-8 border-l-gray-200">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-1">
        <div className="space-y-1 flex-1">
          <div className="flex items-center gap-2">
            <Skeleton className="h-6 w-32" />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-4 rounded-full" />
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
        <Skeleton className="h-6 w-12 rounded-md" />
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Battery Level Skeleton */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-4" />
              <Skeleton className="h-4 w-12" />
            </div>
            <Skeleton className="h-4 w-8" />
          </div>
          <Skeleton className="h-2 w-full rounded-full" />
        </div>

        {/* Location & Stats Skeleton */}
        <div className="flex justify-between text-sm mt-1">
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-4" />
            <Skeleton className="h-3 w-16" />
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-4" />
            <Skeleton className="h-3 w-12" />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="flex flex-row xl:flex-col 2xl:flex-row items-center">
      <div className="flex xl:flex-col w-full items-center 2xl:flex-row gap-4 rounded-xl min-w-xs pb-4 overflow-hidden">
        {Array.from({ length: 10 }).map((_, i) => (
          // Use a key for list rendering
          <React.Fragment key={i}>{skelly}</React.Fragment>
        ))}
      </div>
    </div>
  );
}
