import cors from "cors";
import morgan from "morgan";
import "express-async-errors";
import serverless from "serverless-http";
import { missionRoutes, telemetryRoutes, streamRoutes, droneRoutes } from "./routes";

import { httpErrorHandler } from "./middleware/httpErrorHandler";
import express, { Request, Response, NextFunction } from "express";

export const app = express();
app.use(express.json());
app.use(cors());
app.use(
  morgan(
    process.env.STAGE === "staging" || process.env.STAGE === "production" ? "combined" : "tiny"
  )
);

// ROUTES
app.get("/", (req: Request, res: Response, next: NextFunction) => {
  res.status(200).json({ message: "PHOTOFLEET-API" });
});

app.use("/missions", missionRoutes);
app.use("/drones", droneRoutes);
app.use("/telemetry", telemetryRoutes);
app.use("/streams", streamRoutes);

// ERROR HANDLING
app.use(httpErrorHandler);
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: "Not Found" });
});

export const handler = serverless(app);
