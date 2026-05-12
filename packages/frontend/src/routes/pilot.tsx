import { useEffect } from "react";
import { Outlet } from "react-router";
import BG from "@/assets/bg_lines.svg";

type WindowWithDJIBridge = Window & { djiBridge?: any };
export const pilotWindow = window as WindowWithDJIBridge;

export function PilotPage() {
  // in production we need to show a warning if the page was not opened from the DJI Controller
  // in development, we can skip this check to allow testing in the browser
  useEffect(() => {
    if (!(window as Window & { djiBridge?: unknown }).djiBridge) {
      throw new Error(
        "DJI Bridge is not available. Please ensure you are accessing this page from the DJI Controller"
      );
    }
  }, []);

  return (
    <div
      style={{ backgroundImage: `url(${BG})` }}
      className={
        "bg-muted bg-cover flex min-h-svh flex-col items-center justify-center p-6 md:p-10"
      }
    >
      <Outlet />
    </div>
  );
}
