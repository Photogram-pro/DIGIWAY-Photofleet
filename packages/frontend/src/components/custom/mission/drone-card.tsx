import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { BatteryIcon, CompassIcon, Timer, TimerIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { DroneStateBadge } from "./drone-state-badge";
import { useReplayTiming } from "@/hooks/use-replay-timing";
import { headingToDirection } from "@/lib/utils";
import type { TTelemetry } from "@photofleet/types";

interface DroneCardProps {
  id: string;
  createdAt: string;
  color: string;
  telemetry: TTelemetry[];
  onClick?: () => void;
}

export function DroneCard({ id, createdAt, color, telemetry, onClick }: DroneCardProps) {
  const { mission, replayControlSliderState } = useReplayTiming();
  const [replayControlSliderTargetTime] = replayControlSliderState;
  const [joinedAtThisTime, setJoinedAtThisTime] = useState(false);

  const createdAtUnix = Date.parse(createdAt);
  const joinsAt = createdAtUnix - mission.startedAt;

  const [batteryPercentage, setBatteryPercentage] = useState(-1);
  const [heading, setHeading] = useState(-1);

  useEffect(() => {
    if (createdAtUnix - 1000 <= replayControlSliderTargetTime) {
      const newestTelemetry = telemetry
        .filter((t: any) => Date.parse(t.createdAt) <= replayControlSliderTargetTime)
        .sort((a: any, b: any) => Date.parse(b.createdAt) - Date.parse(a.createdAt))[0];

      setBatteryPercentage(newestTelemetry?.batteryPercentage);
      setHeading(newestTelemetry?.heading);

      setJoinedAtThisTime(true);
    } else setJoinedAtThisTime(false);
  }, [replayControlSliderTargetTime]);

  return (
    <Card
      style={{ borderColor: joinedAtThisTime ? color : "#d1d5db" }}
      className={`w-full max-w-sm min-w-xs border-l-8 transition-all shadow-md ${
        joinedAtThisTime ? `hover:cursor-pointer hover:shadow-lg` : "cursor-default"
      }`}
      onClick={joinedAtThisTime && onClick ? onClick : undefined}
    >
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-1">
        <div className="space-y-1 w-full">
          <div className="flex justify-between items-center gap-2">
            <CardTitle className={`text-lg font-semibold ${!joinedAtThisTime && "opacity-50"}`}>
              Drone Alpha-7
            </CardTitle>
            <DroneStateBadge variant={joinedAtThisTime ? "active" : "inactive"} />
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-xs text-muted-foreground ${!joinedAtThisTime && "opacity-50"}`}>
              ID: {id}
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 relative">
        <div
          className={`transition-all ${!joinedAtThisTime && "blur-sm opacity-50 transition-all"}`}
        >
          {/* Battery Level */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <BatteryIcon className="h-4 w-4 text-green-600" />
                <span className="font-medium">Battery</span>
              </div>
              <span className="font-medium">{batteryPercentage ?? "---"}%</span>
            </div>
            <Progress value={batteryPercentage ?? 0} className="h-2" />
          </div>

          <Separator />

          {/* Location & Stats */}
          <div className="flex justify-between text-sm mt-1">
            <div className="flex items-center gap-2">
              <CompassIcon className="h-3 w-3 text-muted-foreground" />
              <div>
                <p className="font-medium text-xs">
                  {heading ? headingToDirection(heading) : "---"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <TimerIcon className="h-3 w-3 text-muted-foreground" />
              <div className="min-w-[55px] max-w-[55px]">
                <p className="font-medium text-xs">
                  {joinedAtThisTime
                    ? new Date(replayControlSliderTargetTime - createdAtUnix + 1000)
                        .toISOString()
                        .substring(11, 19)
                    : "--:--:--"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Join info overlay */}
        <div
          className={`absolute inset-0  items-center justify-center transition-all ${
            joinedAtThisTime ? "hidden" : "flex"
          }`}
        >
          <div className="bg-white/90 backdrop-blur-sm border border-orange-200 rounded-lg px-4 py-2 shadow-sm">
            <div className="flex items-center gap-2 text-orange-700">
              <Timer className="h-4 w-4" />
              <span className="text-sm font-medium">
                Joins at {new Date(joinsAt).toISOString().substring(11, 19)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
