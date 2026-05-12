import { Router, Request, Response } from "express";
import * as telemetryService from "../../service/telemetryService";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  const result = await telemetryService.getAll();
  res.status(200).json(result);
});

router.post("/", async (req: Request, res: Response) => {
  const result = await telemetryService.create(req.body);
  res.status(201).json(result);
});

router.put("/:id", async (req: Request, res: Response) => {
  const result = await telemetryService.update(req.params.id, req.body);
  res.status(200).json(result);
});

router.delete("/:id", async (req: Request, res: Response) => {
  const result = await telemetryService.deleteById(req.params.id);
  res.status(200).json(result);
});

export { router as telemetryRoutes };
