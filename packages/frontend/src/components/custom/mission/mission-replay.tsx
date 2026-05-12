import { DronePanel } from "@/components/custom/mission/drone-panel";
import { ReplayControlSlider } from "@/components/custom/mission/replay-control-slider";
import { DroneMap } from "@/components/custom/mission/drone-map";
import { useQueries } from "@tanstack/react-query";
import { API_URL } from "@/main";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { ReplayTimingContext } from "@/hooks/use-replay-timing";
import { MissionReplaySkeleton } from "../loading/skeletons/mission-replay-skeleton";
import { fetchJson } from "@/lib/utils";
import type { TDrone, TMission, TTelemetryOfMission } from "@photofleet/types";
import { DroneVideoPlayer } from "./drone-video-player";

export function MissionReplay() {
  // TODO: check if this mission was stopped - if not navigate away (mission replay should not be accessible if the mission is running)
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const { missionId } = useParams();
  const [selectedDroneId, setSelectedDroneId] = useState<string>("");
  const [replayControlSliderTargetTime, setReplayControlSliderTargetTime] = useState(-1); // in milliseconds
  const [isPlaying, setIsPlaying] = useState(false);

  if (!missionId || !uuidRegex.test(missionId)) throw new Error("Invalid or missing Mission ID");

  const queries = useQueries({
    queries: [
      {
        queryKey: [`/missions/${missionId}`],
        queryFn: () => fetchJson<TMission>(`${API_URL}/missions/${missionId}`, "GET"),
      },
      {
        queryKey: [`/missions/${missionId}/telemetry`],
        queryFn: () =>
          fetchJson<TTelemetryOfMission>(`${API_URL}/missions/${missionId}/telemetry`, "GET"),
      },
      {
        queryKey: [`/missions/${missionId}/drones`],
        queryFn: () => fetchJson<TDrone[]>(`${API_URL}/missions/${missionId}/drones`, "GET"),
      },
    ],
  });

  // auto-select the first drone when the list of drones is loaded
  useEffect(() => {
    if (!queries[2].data) return;
    // sort by createdAt ascending
    const sortedDrones = queries[2].data.sort(
      (a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt)
    );
    setSelectedDroneId(sortedDrones[0].id);
  }, [queries[2].data]);

  const [missionQuery, telemetryQuery, dronesQuery] = queries;

  const mission = missionQuery.data;
  const telemetryOfMission = telemetryQuery.data;
  const dronesOfMission = dronesQuery.data?.sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  const isLoading = queries.some((q) => q.isLoading);

  return isLoading || !mission || !telemetryOfMission || !dronesOfMission ? (
    <MissionReplaySkeleton />
  ) : (
    <ReplayTimingContext.Provider
      value={{
        playingState: [isPlaying, setIsPlaying],
        replayControlSliderState: [replayControlSliderTargetTime, setReplayControlSliderTargetTime],
        mission: {
          startedAt: Date.parse((mission as any).createdAt),
          stoppedAt: Date.parse((mission as any).stoppedAt),
        },
      }}
    >
      <div className="flex flex-col w-full h-full p-4 pt-0 gap-4 max-w-full">
        <ReplayControlSlider />

        <div className="flex flex-col xl:flex-row 2xl:flex-col gap-4 w-full h-full">
          <DronePanel
            setSelectedDroneId={setSelectedDroneId}
            drones={dronesOfMission}
            telemetry={telemetryOfMission}
          />

          <div className="flex w-full flex-col xl:flex-col 2xl:flex-row gap-4">
            <DroneVideoPlayer selectedDroneId={selectedDroneId} />
            <DroneMap drones={dronesOfMission} telemetry={telemetryOfMission} />
          </div>
        </div>
      </div>
    </ReplayTimingContext.Provider>
  );
}
