import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { droneTable } from "./droneTable";
import { relations } from "drizzle-orm";
import { createInsertSchema, createUpdateSchema } from "drizzle-zod";

export const streamTable = pgTable("stream", {
  id: uuid("id").primaryKey().defaultRandom(),
  droneId: uuid("drone_id")
    .references(() => droneTable.id, { onDelete: "cascade" })
    .notNull(),
  url: varchar("url", { length: 512 }).notNull(),
  startedAt: timestamp("started_at", { mode: "string" }).notNull(),
  stoppedAt: timestamp("stopped_at", { mode: "string" }).notNull(),
});

export const streamTableRelations = relations(streamTable, ({ one }) => ({
  drone: one(droneTable, {
    fields: [streamTable.droneId],
    references: [droneTable.id],
  }),
}));

export const streamInsertSchema = createInsertSchema(streamTable).pick({
  droneId: true,
  url: true,
  startedAt: true,
  stoppedAt: true,
});

export const streamUpdateSchema = createUpdateSchema(streamTable)
  .pick({
    id: true,
    droneId: true,
    url: true,
    startedAt: true,
    stoppedAt: true,
  })
  .partial();
