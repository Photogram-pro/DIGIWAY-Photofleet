import { createContext, useContext } from "react";

export type TReplayTimingContext = {
  playingState: [boolean, React.Dispatch<React.SetStateAction<boolean>>] | null;
  replayControlSliderState: [number, React.Dispatch<React.SetStateAction<number>>] | null;
  mission: {
    startedAt: number;
    stoppedAt: number;
  };
};

export const ReplayTimingContext = createContext<TReplayTimingContext>({
  playingState: null,
  replayControlSliderState: null,
  mission: { startedAt: -1, stoppedAt: -1 },
});

export const useReplayTiming = () => {
  const context = useContext(ReplayTimingContext);

  if (!context.replayControlSliderState) {
    throw new Error("ReplayControlSliderContext is null");
  }

  if (!context.playingState) {
    throw new Error("PausedState is null");
  }

  // we need to explicitly tell ts that contex.replayControlSliderState and contex.pausedState can no longer be null because it can't automatically
  // infer that we've "narrowed" it to a non-null value after a runtime check
  return context as TReplayTimingContext & {
    replayControlSliderState: NonNullable<[number, React.Dispatch<React.SetStateAction<number>>]>;
    playingState: NonNullable<[boolean, React.Dispatch<React.SetStateAction<boolean>>]>;
  };
};
