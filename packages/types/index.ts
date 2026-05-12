// Drone
export type TDrone = {
  id: string;
  pilotId: string;
  missionId: string;
  color: string;
  createdAt: string;
  updatedAt: string;
};
export type TDroneInsert = Omit<TDrone, "id" | "createdAt" | "updatedAt" | "color">;
export type TDroneUpdate = Partial<TDroneInsert> & { color?: string };

// Mission
export type TMission = {
  id: string;
  name: string;
  joinCode: string;
  createdAt: string;
  updatedAt: string;
  stoppedAt: string | null;
};
export type TMissionInsert = Omit<
  TMission,
  "id" | "stoppedAt" | "createdAt" | "updatedAt" | "joinCode"
>;
export type TMissionUpdate = Partial<TMissionInsert & { stoppedAt: string }>;
export type TTelemetryOfMission = {
  [key: string]: TTelemetry[];
};

// Telemetry
export type TTelemetry = {
  id: string;
  droneId: string;
  latitude: number;
  longitude: number;
  altitude: number;
  heading: number;
  batteryPercentage: number;
  createdAt: string;
};
export type TTelemetryInsert = Omit<TTelemetry, "id" | "createdAt">;
export type TTelemetryUpdate = Partial<TTelemetryInsert>;

// Stream
export type TStream = {
  id: string;
  droneId: string;
  url: string;
  startedAt: string;
  stoppedAt: string;
};
export type TStreamInsert = Omit<TStream, "id">;
export type TStreamUpdate = Partial<TStreamInsert>;
