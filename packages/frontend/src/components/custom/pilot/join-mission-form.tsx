import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/custom/logo";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useEffect } from "react";
import { pilotWindow } from "@/routes/pilot";

export function JoinMissionForm({ className, ...props }: React.ComponentProps<"div">) {
  const regCallback = function () {
    console.log("Callback called🎉, arguments:" + Array.from(arguments));
  };

  // TODO: very important - store credentials securely in backend, not in frontend env variables
  // maybe return them from an api call after authentication
  useEffect(() => {
    pilotWindow.djiBridge.platformVerifyLicense(
      import.meta.env.VITE_DJI_APP_ID,
      import.meta.env.VITE_DJI_APP_KEY,
      import.meta.env.VITE_DJI_LICENSE
    );

    const registerParams = JSON.stringify({
      host: import.meta.env.VITE_MQTT_SERVER_URL, // url of mqtt server, example: tcp://xx.xx.xx.xx:1883
      connectCallback: "regCallback", // js interface for connection status callbacks
      username: import.meta.env.VITE_MQTT_SERVER_USERNAME, // mqtt username
      password: import.meta.env.VITE_MQTT_SERVER_PASSWORD, // mqtt password
    });

    pilotWindow.djiBridge.platformLoadComponent("thing", registerParams);
    pilotWindow.djiBridge.thingConnect(
      import.meta.env.VITE_MQTT_SERVER_USERNAME,
      import.meta.env.VITE_MQTT_SERVER_PASSWORD,
      "regCallback"
    );
  }, []);

  return (
    <div className={cn("flex flex-col gap-6 max-w-sm", className)} {...props}>
      <Logo />
      <Card className="overflow-hidden p-0">
        <CardContent className="p-0">
          <form className="p-6 md:p-8">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center text-center">
                <h1 className="text-2xl font-bold">Join a Mission</h1>
                <p className="text-muted-foreground text-balance">Enter the Mission ID to join</p>
              </div>
              <div className="grid gap-3">
                <Label htmlFor="missionId">Mission ID</Label>
                <InputOTP id="missionId" maxLength={6} required>
                  <InputOTPGroup>
                    <InputOTPSlot className="h-[46px] w-[46px]" index={0} />
                    <InputOTPSlot className="h-[46px] w-[46px]" index={1} />
                    <InputOTPSlot className="h-[46px] w-[46px]" index={2} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot className="h-[46px] w-[46px]" index={3} />
                    <InputOTPSlot className="h-[46px] w-[46px]" index={4} />
                    <InputOTPSlot className="h-[46px] w-[46px]" index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>
              <Button type="submit" className="w-full">
                Join
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
        By clicking continue, you agree to our <a href="#">Terms of Service</a> and{" "}
        <a href="#">Privacy Policy</a>.
      </div>
    </div>
  );
}
