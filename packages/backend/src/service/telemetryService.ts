import z from "zod";
import { db } from "../db";
import * as tables from "../db";
import { eq } from "drizzle-orm";
import * as droneService from "../service/droneService";
import { TTelemetry, TTelemetryInsert, TTelemetryUpdate } from "@photofleet/types";
import { PhHttpException } from "@novitas/ph-core-server";

export async function create(body: TTelemetryInsert): Promise<TTelemetry> {
  const parsedBody = tables.telemetryInsertSchema.parse(body);

  // Check if drone exists (throws 404 if not)
  await droneService.getById(parsedBody.droneId);

  return await db
    .insert(tables.telemetryTable)
    .values(parsedBody)
    .returning()
    .then((res) => res[0] ?? null);
}

export async function getAll(): Promise<TTelemetry[]> {
  return await db.query.telemetryTable.findMany({
    orderBy: (telemetry, { desc }) => [desc(telemetry.createdAt)],
  });
}

export async function getByDrone(id: string): Promise<TTelemetry[]> {
  const parsedId = z.string().uuid().parse(id);
  const result = await db.query.telemetryTable.findMany({
    where: (telemetry, { eq }) => eq(telemetry.droneId, parsedId),
  });

  if (!result) throw new PhHttpException(404, "Drone not found");
  else return result;
}

export async function deleteById(id: string): Promise<TTelemetry> {
  const parsedId = z.string().uuid().parse(id);
  const result = await db
    .delete(tables.telemetryTable)
    .where(eq(tables.telemetryTable.id, parsedId))
    .returning()
    .then((res) => res[0] ?? null);

  if (!result) throw new PhHttpException(404, "Telemetry not found");
  else return result;
}

export async function update(id: string, body: TTelemetryUpdate): Promise<TTelemetry> {
  const parsedId = z.string().uuid().parse(id);
  const parsedBody = tables.telemetryUpdateSchema.parse(body);

  // Check if drone exists (throws 404 if not)
  if (parsedBody.droneId) {
    await droneService.getById(parsedBody.droneId);
  }

  return await db
    .update(tables.telemetryTable)
    .set(parsedBody)
    .where(eq(tables.telemetryTable.id, parsedId))
    .returning()
    .then((res) => res[0] ?? null);
}
