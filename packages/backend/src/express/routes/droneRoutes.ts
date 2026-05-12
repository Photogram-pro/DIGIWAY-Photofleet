import { Router, Request, Response } from "express";
import * as droneService from "../../service/droneService";
import * as telemetryService from "../../service/telemetryService";
import * as streamService from "../../service/streamService";
import { TDroneInsert, TDroneUpdate } from "@photofleet/types";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  const result = await droneService.getAll();
  res.status(200).json(result);
});

router.get("/:id", async (req: Request, res: Response) => {
  const result = await droneService.getById(req.params.id);
  res.status(200).json(result);
});

router.post("/", async (req: Request, res: Response) => {
  const result = await droneService.create(req.body as TDroneInsert);
  res.status(201).json(result);
});

router.put("/:id", async (req: Request, res: Response) => {
  const result = await droneService.update(req.params.id, req.body as TDroneUpdate);
  res.status(200).json(result);
});

router.delete("/:id", async (req: Request, res: Response) => {
  const result = await droneService.deleteById(req.params.id);
  res.status(200).json(result);
});

router.get("/:id/telemetry", async (req: Request, res: Response) => {
  const result = await telemetryService.getByDrone(req.params.id);
  res.status(200).json(result);
});

router.get("/:id/streams", async (req: Request, res: Response) => {
  const result = await streamService.getByDrone(req.params.id);
  res.status(200).json(result);
});

export { router as droneRoutes };
