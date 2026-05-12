import { Button } from "@/components/ui/button";
import { fetchJson } from "@/lib/utils";
import { API_URL } from "@/main";
import type { TDrone, TMission } from "@photofleet/types";
import { useQueries } from "@tanstack/react-query";
import { CalendarIcon, ServerIcon, UsersIcon } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { CenteredSpinner } from "../loading/centered-spinner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DeleteMissionDialog } from "../dialogs/mission/delete-mission-dialog";
import { EditMissionDialog } from "../dialogs/mission/edit-mission-dialog";

export function MissionOverview() {
  const navigate = useNavigate();
  const { missionId } = useParams();

  const queries = useQueries({
    queries: [
      {
        queryKey: [`/missions/${missionId}`],
        queryFn: () => fetchJson<TMission>(`${API_URL}/missions/${missionId}`, "GET"),
      },
      {
        queryKey: [`/missions/${missionId}/drones`],
        queryFn: () => fetchJson<TDrone[]>(`${API_URL}/missions/${missionId}/drones`, "GET"),
      },
    ],
  });

  const [missionQuery, dronesofMissionQuery] = queries;

  if (missionQuery.isLoading || dronesofMissionQuery.isLoading) return <CenteredSpinner />;
  if (missionQuery.data && dronesofMissionQuery.data) {
    return (
      <Card className="w-full max-w-2xl m-auto">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl font-bold">{missionQuery.data?.name}</CardTitle>
              <CardDescription className="mt-1">Created by TODO</CardDescription>
            </div>
            <div className="flex gap-2">
              <EditMissionDialog mission={missionQuery.data} />
              <DeleteMissionDialog mission={missionQuery.data} />
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="grid grid-cols-3 justify-between gap-4 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-2 text-sm">
              <CalendarIcon className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="font-medium">Started at</p>
                <p className="text-muted-foreground">
                  {new Date(missionQuery.data?.createdAt || "").toLocaleString("de-DE", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 text-sm">
              {missionQuery.data.stoppedAt ? (
                <>
                  <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Stopped at</p>
                    <p className="text-muted-foreground">
                      {new Date(missionQuery.data?.stoppedAt || "").toLocaleString("de-DE", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        second: "2-digit",
                      })}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <ServerIcon className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">MQTT Server (Telemetry)</p>
                    <p className="text-muted-foreground">Starting... (todo)</p>
                  </div>
                </>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 text-sm">
              {missionQuery.data.stoppedAt ? (
                <>
                  <UsersIcon className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Participants</p>
                    <p className="text-muted-foreground">{dronesofMissionQuery.data.length}</p>
                  </div>
                </>
              ) : (
                <>
                  <ServerIcon className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">RTMP Server (Video)</p>
                    <p className="text-muted-foreground">Starting... (todo)</p>
                  </div>
                </>
              )}
            </div>
          </div>

          {!missionQuery.data.stoppedAt && (
            <div className="text-center">
              <p className="text-sm font-medium mb-3">
                Pilots need to enter this code to join the mission
              </p>
              <div className="inline-flex items-center justify-center p-6 bg-muted rounded-lg border-2 border-dashed border-border">
                <span className="text-4xl font-mono font-bold tracking-widest text-foreground">
                  {missionQuery.data?.joinCode}
                </span>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2">
            {missionQuery.data.stoppedAt ? (
              <Button className="w-full" onClick={() => navigate("replay")}>
                View Replay
              </Button>
            ) : (
              <Button className="w-full">View Mission</Button>
            )}
          </div>

          <div className="text-center text-sm text-muted-foreground">
            {!missionQuery.data.stoppedAt ? (
              <p>This mission will automatically be stopped in 24h (todo)</p>
            ) : (
              <p>This mission was stopped. You can see the replay by clicking the button above.</p>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }
}
