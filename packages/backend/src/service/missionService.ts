import z from "zod";
import { db } from "../db";
import * as tables from "../db";
import { eq } from "drizzle-orm";
import { PhHttpException } from "@novitas/ph-core-server";
import {
  TDrone,
  TMission,
  TMissionInsert,
  TMissionUpdate,
  TTelemetryOfMission,
} from "@photofleet/types";

export async function create(body: TMissionInsert): Promise<TMission> {
  const parsedBody = tables.missionInsertSchema.parse(body);
  return await db
    .insert(tables.missionTable)
    .values(parsedBody)
    .returning()
    .then((res) => res[0] ?? null);
}

export async function getAll(): Promise<TMission[]> {
  return await db.query.missionTable.findMany({
    orderBy: (mission, { desc }) => [desc(mission.createdAt)],
  });
}

export async function getById(id: string): Promise<TMission> {
  const parsedId = z.string().uuid().parse(id);
  const result = await db.query.missionTable.findFirst({
    where: (mission, { eq }) => eq(mission.id, parsedId),
  });

  if (!result) throw new PhHttpException(404, "Mission not found");
  else return result;
}

export async function deleteById(id: string): Promise<TMission> {
  const parsedId = z.string().uuid().parse(id);
  const result = await db
    .delete(tables.missionTable)
    .where(eq(tables.missionTable.id, parsedId))
    .returning()
    .then((res) => res[0] ?? null);

  if (!result) throw new PhHttpException(404, "Mission not found");
  else return result;
}

export async function update(id: string, body: TMissionUpdate): Promise<TMission> {
  const parsedId = z.string().uuid().parse(id);
  const parsedBody = tables.missionUpdateSchema.parse(body);

  const result = await db
    .update(tables.missionTable)
    .set(parsedBody)
    .where(eq(tables.missionTable.id, parsedId))
    .returning()
    .then((res) => res[0] ?? null);

  if (!result) throw new PhHttpException(404, "Mission not found");
  else return result;
}

export async function getDronesOfMission(id: string): Promise<TDrone[]> {
  const parsedId = z.string().uuid().parse(id);

  const result = await db.query.droneTable.findMany({
    where: eq(tables.droneTable.missionId, parsedId),
  });

  if (!result) throw new PhHttpException(404, "Mission not found");
  else return result;
}

export async function getTelemetryOfMission(id: string): Promise<TTelemetryOfMission> {
  const parsedId = z.string().uuid().parse(id);

  const result = await db
    .select({
      telemetry: tables.telemetryTable,
    })
    .from(tables.telemetryTable)
    .innerJoin(tables.droneTable, eq(tables.telemetryTable.droneId, tables.droneTable.id))
    .where(eq(tables.droneTable.missionId, parsedId));

  if (!result) throw new PhHttpException(404, "Mission not found");

  // extract telemetry records
  const telemetry = result.map((row) => row.telemetry);

  // group by droneId
  const grouped = telemetry.reduce((acc, item) => {
    if (!acc[item.droneId]) {
      acc[item.droneId] = [];
    }
    acc[item.droneId].push(item);
    return acc;
  }, {} as { [key: string]: typeof telemetry });

  return grouped;
}
