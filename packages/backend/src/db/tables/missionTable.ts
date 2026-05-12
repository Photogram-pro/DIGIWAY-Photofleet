import { relations, sql } from "drizzle-orm";
import { pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { droneTable } from "./droneTable";
import { createInsertSchema, createUpdateSchema } from "drizzle-zod";

export const missionTable = pgTable("mission", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 256 }).notNull(),
  joinCode: varchar("join_code", { length: 6 })
    .unique()
    .default(sql`substring(md5(random()::text) for 6)`)
    .notNull(),
  stoppedAt: timestamp("stopped_at", { mode: "string" }),
  createdAt: timestamp("created_at", { mode: "string" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "string" })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date().toISOString()),
});

export const missionTableRelations = relations(missionTable, ({ many }) => ({
  drones: many(droneTable),
}));

export const missionInsertSchema = createInsertSchema(missionTable).pick({
  name: true,
});

export const missionUpdateSchema = createUpdateSchema(missionTable).pick({
  name: true,
  stoppedAt: true,
});
