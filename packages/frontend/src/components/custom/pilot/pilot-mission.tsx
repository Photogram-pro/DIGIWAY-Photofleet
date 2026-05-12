import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Logo } from "@/components/custom/logo";
import { pilotWindow } from "@/routes/pilot";

export function PilotMission({ className, ...props }: React.ComponentProps<"div">) {
  const leaveMission = () => {
    pilotWindow.djiBridge.platformUnloadComponent("thing"); // TODO: test this
    // Logic to leave the mission
    console.log("Leaving mission...");
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Logo />
      <Card className="overflow-hidden p-0">
        <CardContent className="p-0">
          <div className="flex flex-col gap-6 p-6 md:p-8">
            <div className="flex flex-col items-center text-center">
              <span>
                <div className="flex text-2xl gap-2">
                  <h1>Mission</h1>
                  <h1 className="font-bold underline">223-625</h1>
                </div>
              </span>
            </div>
            <div className="grid gap-3">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 bg-green-800 rounded-full" />
                <p>MQTT Server (Telemetry) - Connected</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 bg-yellow-500 rounded-full" />
                <p>RTMP Server (Video Stream) - Connecting...</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <Button variant="destructive" onClick={leaveMission}>
        Leave Mission
      </Button>
    </div>
  );
}
