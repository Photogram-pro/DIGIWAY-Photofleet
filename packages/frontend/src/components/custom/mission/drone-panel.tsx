import type { TDrone, TTelemetryOfMission } from "@photofleet/types";
import { DroneCard } from "./drone-card";
import { useParams } from "react-router";

interface DronePanelProps {
  drones: TDrone[];
  telemetry: TTelemetryOfMission;
  setSelectedDroneId: React.Dispatch<React.SetStateAction<string>>;
}

export function DronePanel({ drones, telemetry, setSelectedDroneId }: DronePanelProps) {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const { missionId } = useParams();

  if (!missionId || !uuidRegex.test(missionId)) throw new Error("Invalid or missing Mission ID");

  return (
    <div className="flex flex-row xl:flex-col 2xl:flex-row items-center">
      <div className="flex xl:flex-col w-full items-center 2xl:flex-row gap-4 rounded-xl min-w-xs pb-4 overflow-auto">
        {drones.map((d: TDrone) => (
          <DroneCard
            key={d.id}
            id={d.id}
            color={d.color}
            createdAt={d.createdAt as string}
            telemetry={telemetry[d.id]}
            onClick={() => setSelectedDroneId(d.id)}
          />
        ))}
      </div>
    </div>
  );
}
