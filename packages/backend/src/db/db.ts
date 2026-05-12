import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./tables";

// for query purposes
export const connection = postgres(process.env.POSTGRES_DB_URL as string);
export const db = drizzle(connection, { schema });
