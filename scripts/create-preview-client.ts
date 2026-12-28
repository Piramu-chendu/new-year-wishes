import { randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import { parse } from "dotenv";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

import { clients } from "../src/lib/db/schema";
import { hashPassword } from "../src/lib/auth/password";
import { createClientSchema } from "../src/lib/auth/validation";

async function main() {
  const [name, username, companyName] =
    process.argv.slice(2);

  if (!name || !username) {
    throw new Error(
      'Usage: npm run client:create:preview -- "Name" "username" "Company"'
    );
  }

  const env = parse(
    readFileSync(".env.preview.local")
  );

  if (!env.DATABASE_URL) {
    throw new Error("Preview database URL is missing.");
  }

  const url = new URL(env.DATABASE_URL);

  if (
    url.pathname !== "/new_year_wishes_preview" ||
    !url.hostname.endsWith(".neon.tech") ||
    url.hostname.includes("-pooler") ||
    url.username !== "neondb_owner" ||
    url.searchParams.get("sslmode") !== "verify-full"
  ) {
    throw new Error(
      "Unexpected database target. Operation stopped."
    );
  }

  const password = randomBytes(18)
    .toString("base64url");

  const input = createClientSchema.parse({
    name,
    username,
    companyName,
    password,
  });

  const pool = new Pool({
    connectionString: env.DATABASE_URL,
    max: 1,
    connectionTimeoutMillis: 15000,
  });

  const db = drizzle(pool);

  try {
    const identity = await pool.query(
      "SELECT current_database() AS database, current_user AS username"
    );

    const connection = identity.rows[0];

    if (
      connection.database !== "new_year_wishes_preview" ||
      connection.username !== "neondb_owner"
    ) {
      throw new Error("Unexpected database identity.");
    }

    const passwordHash = await hashPassword(
      input.password
    );

    const [client] = await db
      .insert(clients)
      .values({
        name: input.name,
        companyName: input.companyName || null,
        username: input.username,
        passwordHash,
        isActive: true,
      })
      .onConflictDoNothing({
        target: clients.username,
      })
      .returning({
        name: clients.name,
        username: clients.username,
        companyName: clients.companyName,
      });

    if (!client) {
      throw new Error("Username already exists.");
    }

    console.log("\n========== PREVIEW CLIENT CREATED ==========");
    console.log("Database: new_year_wishes_preview");
    console.log("Name:", client.name);
    console.log("Company:", client.companyName);
    console.log("Username:", client.username);
    console.log("Password:", password);
    console.log("Status: Active");
    console.log("Save the password securely.");

  } finally {
    await pool.end();
  }
}

main().catch((error: unknown) => {
  console.error(
    "Preview client creation failed:",
    error instanceof Error ? error.name : "Unknown error"
  );

  process.exitCode = 1;
});
