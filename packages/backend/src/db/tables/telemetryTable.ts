import { pgTable, uuid, timestamp, doublePrecision, real, integer } from "drizzle-orm/pg-core";
import { droneTable } from "./droneTable";
import { relations } from "drizzle-orm";
import { createInsertSchema, createUpdateSchema } from "drizzle-zod";

export const telemetryTable = pgTable("telemetry", {
  id: uuid("id").primaryKey().defaultRandom(),
  droneId: uuid("drone_id")
    .references(() => droneTable.id, { onDelete: "cascade" })
    .notNull(),
  latitude: doublePrecision("latitude").notNull(),
  longitude: doublePrecision("longitude").notNull(),
  altitude: real("altitude").notNull(),
  heading: integer("heading").notNull(),
  batteryPercentage: integer("battery_percentage").notNull(),
  createdAt: timestamp("created_at", { mode: "string" }).notNull().defaultNow(),
});

export const telemetryTableRelations = relations(telemetryTable, ({ one }) => ({
  drone: one(droneTable, {
    fields: [telemetryTable.droneId],
    references: [droneTable.id],
  }),
}));

export const telemetryInsertSchema = createInsertSchema(telemetryTable).pick({
  droneId: true,
  latitude: true,
  longitude: true,
  altitude: true,
  heading: true,
  batteryPercentage: true,
});

export const telemetryUpdateSchema = createUpdateSchema(telemetryTable).pick({
  droneId: true,
  latitude: true,
  longitude: true,
  altitude: true,
  heading: true,
  batteryPercentage: true,
});
