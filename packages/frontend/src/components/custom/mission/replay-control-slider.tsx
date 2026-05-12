import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { PauseIcon, PlayIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useReplayTiming } from "@/hooks/use-replay-timing";

export function ReplayControlSlider() {
  const { mission, replayControlSliderState, playingState } = useReplayTiming();
  const [replayControlSliderTargetTime, setReplayControlSliderTargetTime] =
    replayControlSliderState;
  const [isPlaying, setIsPlaying] = playingState;
  const [remainingTime, setRemainingTime] = useState(mission.stoppedAt - mission.startedAt);

  // Initialize slider position on mount
  useEffect(() => {
    setReplayControlSliderTargetTime(mission.startedAt);
  }, []);

  // Handle play/pause side effects
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isPlaying) {
      interval = setInterval(() => {
        setReplayControlSliderTargetTime((prev) => prev + 1000);
        setRemainingTime((prev) => prev - 1000);
      }, 1000);
    }

    return () => {
      clearInterval(interval);
    };
  }, [isPlaying]);

  // stop playback
  useEffect(() => {
    if (remainingTime <= 1000) setIsPlaying(false);
  }, [remainingTime]);

  return (
    <div className="flex gap-4 items-center">
      <Button onClick={() => setIsPlaying((prev) => !prev)}>
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </Button>

      {/* Elapsed time in hh:mm:ss format */}
      <div className="min-w-[70px] max-w-[70px]">
        {new Date(mission.stoppedAt - mission.startedAt - remainingTime)
          .toISOString()
          .substring(11, 19)}
      </div>

      <Slider
        value={[replayControlSliderTargetTime]}
        onValueChange={(v) => {
          setReplayControlSliderTargetTime(v[0]);
          setRemainingTime(mission.stoppedAt - v[0]);
        }}
        defaultValue={[mission.startedAt]}
        min={mission.startedAt}
        max={mission.stoppedAt}
        step={1000}
      />

      {/* Remaining time in hh:mm:ss format */}
      <div className="min-w-[70px] max-w-[70px]">
        {new Date(remainingTime).toISOString().substring(11, 19)}
      </div>
    </div>
  );
}
