import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { missionTable } from "./missionTable";
import { relations } from "drizzle-orm";
import { streamTable } from "./streamTable";
import { telemetryTable } from "./telemetryTable";
import { createInsertSchema, createUpdateSchema } from "drizzle-zod";

export const droneTable = pgTable("drone", {
  id: uuid("id").primaryKey().defaultRandom(),
  pilotId: uuid("pilot_id").notNull(),
  missionId: uuid("mission_id")
    .references(() => missionTable.id, { onDelete: "cascade" })
    .notNull(),
  color: varchar("color", { length: 7 }).notNull(),
  createdAt: timestamp("created_at", { mode: "string" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "string" })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date().toISOString()),
});

export const droneTableRelations = relations(droneTable, ({ one, many }) => ({
  streams: many(streamTable),
  telemetry: many(telemetryTable),
  drone: one(missionTable, {
    fields: [droneTable.missionId],
    references: [missionTable.id],
  }),
}));

export const droneInsertSchema = createInsertSchema(droneTable).pick({
  pilotId: true,
  missionId: true,
});

export const droneUpdateSchema = createUpdateSchema(droneTable).pick({
  pilotId: true,
  missionId: true,
  color: true,
});
