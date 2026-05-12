import { fetchJson } from "@/lib/utils";
import { API_URL } from "@/main";
import type { TStream } from "@photofleet/types";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { CenteredSpinner } from "../loading/centered-spinner";
import { useReplayTiming } from "@/hooks/use-replay-timing";
import { Timer } from "lucide-react";

interface DroneVideoPlayerProps {
  selectedDroneId: string;
}

/**
 * Pretty complicated component.
 * Finds the right video stream for the current replay time of the selected drone and plays it.
 * Allows seeking/skipping and pausing/playing.
 * There is a video tag for each stream of the drone, but only the active one is visible. This allows preloading and seemless switching/playing because of preloading.
 */
export function DroneVideoPlayer({ selectedDroneId }: DroneVideoPlayerProps) {
  const videoRefs = useRef<Map<string, HTMLVideoElement>>(new Map());
  const { replayControlSliderState, mission, playingState } = useReplayTiming();
  const [isPlaying] = playingState;
  const [replayControlSliderTargetTime] = replayControlSliderState;

  const [activeStream, setActiveStream] = useState<TStream | null>(null);
  const [streamsOfDrone, setStreamsOfDrone] = useState<TStream[]>([]);

  const streamsOfDroneQuery = useQuery({
    queryKey: [`/drones/${selectedDroneId}/streams`],
    queryFn: () => fetchJson<TStream[]>(`${API_URL}/drones/${selectedDroneId}/streams`, "GET"),
    enabled: !!selectedDroneId, // only run the query if selectedDroneId is truthy
  });

  // sort by startedAt once we fetch (earliest stream first)
  useEffect(() => {
    if (!streamsOfDroneQuery.data) return;
    const sorted = [...streamsOfDroneQuery.data].sort(
      (a, b) => Date.parse(a.startedAt) - Date.parse(b.startedAt)
    );
    setStreamsOfDrone(sorted);
  }, [streamsOfDroneQuery.data]);

  // figure out which stream is active for the current replay time
  useEffect(() => {
    if (!streamsOfDrone.length) return;

    const activeStream = streamsOfDrone.find((stream) => {
      const startedAt = Date.parse(stream.startedAt);
      const stoppedAt = Date.parse(stream.stoppedAt);
      return (
        replayControlSliderTargetTime >= startedAt && replayControlSliderTargetTime <= stoppedAt
      );
    });

    setActiveStream(activeStream ?? null);
  }, [replayControlSliderTargetTime, streamsOfDrone]);

  // seek and play the active stream when time changes
  useEffect(() => {
    if (!activeStream) return;
    const videoEl = videoRefs.current.get(activeStream.id);
    if (!videoEl) return;

    const offsetSeconds =
      (replayControlSliderTargetTime - Date.parse(activeStream.startedAt)) / 1000;

    const seekAndPlay = () => {
      if (Math.abs(videoEl.currentTime - offsetSeconds) > 0.3) {
        videoEl.currentTime = offsetSeconds;
      }
      if (isPlaying) videoEl.play();
    };

    if (videoEl.readyState >= 1) {
      seekAndPlay();
    } else {
      videoEl.onloadedmetadata = () => seekAndPlay();
    }
  }, [replayControlSliderTargetTime, activeStream]);

  // handle play/pause toggle
  useEffect(() => {
    if (!activeStream) return;
    const videoEl = videoRefs.current.get(activeStream.id);
    if (!videoEl) return;

    if (isPlaying) {
      videoEl.play();
    } else {
      videoEl.pause();
    }
  }, [isPlaying, activeStream]);

  if (streamsOfDroneQuery.isLoading) {
    return (
      <div className="bg-gray-100 aspect-video rounded-xl text-gray-500 2xl:flex-1">
        <CenteredSpinner />
      </div>
    );
  }

  return (
    <div className="bg-gray-100 aspect-video rounded-xl overflow-hidden relative border 2xl:flex-1">
      {!activeStream && (
        <div className="flex w-full h-full items-center justify-center">
          <div className="bg-white/90 backdrop-blur-sm border border-orange-200 rounded-lg px-4 py-2 shadow-sm flex items-center gap-2 text-orange-700">
            <Timer className="h-4 w-4" />
            <span className="text-sm font-medium">
              Stream starts at{" "}
              {streamsOfDrone.length > 0 &&
                new Date(Date.parse(streamsOfDrone[0].startedAt) - mission.startedAt)
                  .toISOString()
                  .substring(11, 19)}
            </span>
          </div>
        </div>
      )}

      {streamsOfDrone.map((stream) => (
        <video
          key={stream.id}
          ref={(el) => {
            if (el) videoRefs.current.set(stream.id, el);
            else videoRefs.current.delete(stream.id);
          }}
          src={stream.url}
          className={`absolute w-full h-full ${
            stream.id === activeStream?.id ? "block" : "hidden"
          }`}
          muted
          playsInline
          preload="auto"
        />
      ))}
    </div>
  );
}
