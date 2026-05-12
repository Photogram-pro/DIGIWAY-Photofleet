import z from "zod";
import { db } from "../db";
import * as tables from "../db";
import { eq } from "drizzle-orm";
import { PhHttpException } from "@novitas/ph-core-server";
import { TStream, TStreamInsert, TStreamUpdate } from "@photofleet/types";

export async function create(body: TStreamInsert): Promise<TStream> {
  const parsedBody = tables.streamInsertSchema.parse(body);
  return await db
    .insert(tables.streamTable)
    .values(parsedBody)
    .returning()
    .then((res) => res[0] ?? null);
}

export async function getAll(): Promise<TStream[]> {
  return await db.query.streamTable.findMany({
    orderBy: (stream, { desc }) => [desc(stream.stoppedAt)],
  });
}

export async function getById(id: string): Promise<TStream> {
  const parsedId = z.string().uuid().parse(id);
  const result = await db.query.streamTable.findFirst({
    where: (stream, { eq }) => eq(stream.id, parsedId),
  });

  if (!result) throw new PhHttpException(404, "Stream not found");
  else return result;
}

export async function deleteById(id: string): Promise<TStream> {
  const parsedId = z.string().uuid().parse(id);
  const result = await db
    .delete(tables.streamTable)
    .where(eq(tables.streamTable.id, parsedId))
    .returning()
    .then((res) => res[0] ?? null);

  if (!result) throw new PhHttpException(404, "Stream not found");
  else return result;
}

export async function update(id: string, body: TStreamUpdate): Promise<TStream> {
  const parsedId = z.string().uuid().parse(id);
  const parsedBody = tables.streamUpdateSchema.parse(body);

  const result = await db
    .update(tables.streamTable)
    .set(parsedBody)
    .where(eq(tables.streamTable.id, parsedId))
    .returning()
    .then((res) => res[0] ?? null);

  if (!result) throw new PhHttpException(404, "Stream not found");
  else return result;
}

export async function getByDrone(id: string): Promise<TStream[]> {
  const parsedId = z.string().uuid().parse(id);
  const result = await db.query.streamTable.findMany({
    where: (telemetry, { eq }) => eq(telemetry.droneId, parsedId),
  });

  if (!result) throw new PhHttpException(404, "Drone not found");
  else return result;
}
