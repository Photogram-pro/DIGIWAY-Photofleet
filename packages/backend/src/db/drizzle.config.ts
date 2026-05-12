import * as dotenv from "dotenv";
import { defineConfig } from "drizzle-kit";

dotenv.config();

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/tables/*",
  out: "./src/db/drizzle",
  dbCredentials: {
    url: process.env.POSTGRES_DB_URL ?? "",
  },
});
