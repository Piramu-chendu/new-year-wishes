import { config } from "dotenv";

config({ path: ".env.local", quiet: true });

async function main() {
  const { pool } = await import("../src/lib/db");

  try {
    const result = await pool.query(`
      SELECT
        current_database() AS database,
        current_user AS username,
        NOW() AS server_time
    `);

    const connection = result.rows[0];

    if (
      connection.database !== "new_year_wishes_dev" ||
      connection.username !== "ny2027_app"
    ) {
      throw new Error("Unexpected database or database user.");
    }

    console.log("Database connection successful.");
    console.table(result.rows);
  } finally {
    await pool.end();
  }
}

main().catch((error: unknown) => {
  console.error(
    "Database connection failed:",
    error instanceof Error ? error.message : "Unknown error"
  );

  process.exitCode = 1;
});
