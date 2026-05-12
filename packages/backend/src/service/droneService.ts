import z from "zod";
import { db } from "../db";
import * as tables from "../db";
import { eq } from "drizzle-orm";
import * as missionService from "../service/missionService";
import { PhHttpException } from "@novitas/ph-core-server";
import { TDrone, TDroneInsert, TDroneUpdate } from "@photofleet/types";

const droneColorPalette = [
  "#ef4444", // red-500
  "#3b82f6", // blue-500
  "#22c55e", // green-500
  "#8b5cf6", // violet-500
  "#f97316", // orange-500
  "#84cc16", // lime-500
  "#0ea5e9", // sky-500
  "#eab308", // yellow-500
  "#d946ef", // fuchsia-500
  "#10b981", // emerald-500
  "#a855f7", // purple-500
  "#14b8a6", // teal-500
  "#06b6d4", // cyan-500
  "#ec4899", // pink-500
  "#f59e0b", // amber-500
  "#f43f5e", // rose-500
  "#78716c", // stone-500
  "#6366f1", // indigo-500
  "#64748b", // slate-500
  "#ffffff", // white
];

function assignDroneColor(existingColors: string[]) {
  const taken = new Set(existingColors.map((c) => c.toLowerCase()));

  for (const color of droneColorPalette) {
    if (!taken.has(color.toLowerCase())) {
      return color;
    }
  }

  // fallback to black if all colors are taken
  // this will never happen because there are 20 colors in the palette and max 20 drones per mission
  return "#000000";
}

export async function create(body: TDroneInsert): Promise<TDrone> {
  const parsedBody = tables.droneInsertSchema.parse(body);

  // TODO: check if pilotId exists in ph-auth

  // Check if mission exists (throws 404 if not)
  await missionService.getById(parsedBody.missionId);

  const existingDronesOfMission = await missionService.getDronesOfMission(parsedBody.missionId);

  if (existingDronesOfMission.length === 20)
    throw new PhHttpException(409, "Maximum number of drones for this mission was reached (20)");

  const existingColors = existingDronesOfMission.map((d) => d.color);
  const color = assignDroneColor(existingColors);

  return await db
    .insert(tables.droneTable)
    .values({ ...parsedBody, color })
    .returning()
    .then((res) => res[0] ?? null);
}

export async function getAll(): Promise<TDrone[]> {
  return await db.query.droneTable.findMany({
    orderBy: (drone, { desc }) => [desc(drone.createdAt)],
  });
}

export async function getById(id: string): Promise<TDrone> {
  const parsedId = z.string().uuid().parse(id);
  const result = await db.query.droneTable.findFirst({
    where: (drone, { eq }) => eq(drone.id, parsedId),
  });

  if (!result) throw new PhHttpException(404, "Drone not found");
  else return result;
}

export async function deleteById(id: string): Promise<TDrone> {
  const parsedId = z.string().uuid().parse(id);
  const result = await db
    .delete(tables.droneTable)
    .where(eq(tables.droneTable.id, parsedId))
    .returning()
    .then((res) => res[0] ?? null);

  if (!result) throw new PhHttpException(404, "Drone not found");
  else return result;
}

export async function update(id: string, body: TDroneUpdate): Promise<TDrone> {
  const parsedId = z.string().uuid().parse(id);
  const parsedBody = tables.droneUpdateSchema.parse(body);

  // Check if mission exists (throws 404 if not)
  if (parsedBody.missionId) {
    await missionService.getById(parsedBody.missionId);
  }

  if (parsedBody.pilotId) {
    // TODO: check if pilotId exists in ph-auth
  }

  return await db
    .update(tables.droneTable)
    .set(parsedBody)
    .where(eq(tables.droneTable.id, parsedId))
    .returning()
    .then((res) => res[0] ?? null);
}
