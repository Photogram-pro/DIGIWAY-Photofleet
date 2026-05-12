import { Router, Request, Response } from "express";
import { PhHttpException } from "@novitas/ph-core-server";
import * as streamService from "../../service/streamService";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  const result = await streamService.getAll();
  res.status(200).json(result);
});

router.get("/:id", async (req: Request, res: Response) => {
  const result = await streamService.getById(req.params.id);
  if (!result) throw new PhHttpException(404, "Stream not found");
  res.status(200).json(result);
});

router.post("/", async (req: Request, res: Response) => {
  const result = await streamService.create(req.body);
  res.status(201).json(result);
});

router.put("/:id", async (req: Request, res: Response) => {
  const result = await streamService.update(req.params.id, req.body);
  res.status(200).json(result);
});

router.delete("/:id", async (req: Request, res: Response) => {
  const result = await streamService.deleteById(req.params.id);
  res.status(200).json(result);
});

export { router as streamRoutes };
