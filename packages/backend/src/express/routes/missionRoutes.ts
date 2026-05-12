import { Router, Request, Response } from "express";
import { PhHttpException } from "@novitas/ph-core-server";
import * as missionService from "../../service/missionService";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  const result = await missionService.getAll();
  res.status(200).json(result);
});

router.get("/:id", async (req: Request, res: Response) => {
  const result = await missionService.getById(req.params.id);
  if (!result) throw new PhHttpException(404, "Mission not found");
  res.status(200).json(result);
});

router.post("/", async (req: Request, res: Response) => {
  const result = await missionService.create(req.body);
  res.status(201).json(result);
});

router.put("/:id", async (req: Request, res: Response) => {
  const result = await missionService.update(req.params.id, req.body);
  res.status(200).json(result);
});

router.delete("/:id", async (req: Request, res: Response) => {
  const result = await missionService.deleteById(req.params.id);
  res.status(200).json(result);
});

router.get("/:id/drones", async (req: Request, res: Response) => {
  const result = await missionService.getDronesOfMission(req.params.id);
  res.status(200).json(result);
});

router.get("/:id/telemetry", async (req: Request, res: Response) => {
  const result = await missionService.getTelemetryOfMission(req.params.id);
  res.status(200).json(result);
});

export { router as missionRoutes };
