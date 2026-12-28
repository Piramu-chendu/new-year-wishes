import { config } from "dotenv";

config({
  path: ".env.local",
  quiet: true,
});

export async function withClientDatabase<T>(
  operation: (
    database: typeof import("../../src/lib/db").db
  ) => Promise<T>
): Promise<T> {
  const { db, pool } = await import("../../src/lib/db");

  try {
    const result = await pool.query(
      "SELECT current_database() AS database, current_user AS username"
    );

    const connection = result.rows[0];

    if (
      connection.database !== "new_year_wishes_dev" ||
      connection.username !== "ny2027_app"
    ) {
      throw new Error(
        "Unexpected database connection. Operation stopped."
      );
    }

    return await operation(db);
  } finally {
    await pool.end();
  }
}

export function handleScriptError(error: unknown) {
  console.error(
    error instanceof Error
      ? error.message
      : "Client management operation failed."
  );

  process.exitCode = 1;
}
