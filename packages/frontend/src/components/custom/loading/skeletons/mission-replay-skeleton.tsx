import { Skeleton } from "@/components/ui/skeleton";
import { DronePanelSkeleton } from "./drone-panel-skeleton";
import { ReplayControlSliderSkeleton } from "./replay-control-slider-sleleton";

export function MissionReplaySkeleton() {
  return (
    <div className="flex flex-col w-full h-full p-4 pt-0 gap-4 max-w-full">
      <ReplayControlSliderSkeleton />

      <div className="flex flex-col xl:flex-row 2xl:flex-col gap-4 w-full h-full">
        <DronePanelSkeleton />

        <div className="flex w-full flex-col xl:flex-col 2xl:flex-row gap-4">
          <Skeleton className="aspect-video rounded-xl flex-1" />
          <Skeleton className="aspect-video rounded-xl flex-1" />
        </div>
      </div>
    </div>
  );
}
