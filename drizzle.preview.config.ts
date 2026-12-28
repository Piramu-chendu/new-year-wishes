import { readFileSync } from "node:fs";
import { parse } from "dotenv";
import { defineConfig } from "drizzle-kit";

const previewEnv = parse(
  readFileSync(".env.preview.local")
);

const databaseUrl = previewEnv.DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    "Preview DATABASE_URL is not configured."
  );
}

const url = new URL(databaseUrl);

if (
  url.pathname !== "/new_year_wishes_preview" ||
  !url.hostname.endsWith(".neon.tech") ||
  url.hostname.includes("-pooler") ||
  url.username !== "neondb_owner" ||
  url.searchParams.get("sslmode") !== "verify-full"
) {
  throw new Error(
    "Unexpected database target. Migration stopped."
  );
}

export default defineConfig({
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl,
  },
  strict: true,
  verbose: true,
});
