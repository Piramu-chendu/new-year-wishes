import { randomBytes } from "node:crypto";
import { config } from "dotenv";

import { hashPassword } from "../src/lib/auth/password";
import { createClientSchema } from "../src/lib/auth/validation";

config({
  path: ".env.local",
  quiet: true,
});

async function main() {
  const [name, username, companyName] =
    process.argv.slice(2);

  if (!name || !username) {
    console.error(
      'Usage: npm run client:create -- "Client Name" "username" "Company Name"'
    );

    process.exitCode = 1;
    return;
  }

  const password = randomBytes(18)
    .toString("base64url");

  const input = createClientSchema.parse({
    name,
    username,
    companyName,
    password,
  });

  const { db, pool } = await import("../src/lib/db");
  const { clients } = await import("../src/lib/db/schema");

  try {
    const result = await pool.query(
      "SELECT current_database() AS database, current_user AS username"
    );

    if (
      result.rows[0].database !== "new_year_wishes_dev" ||
      result.rows[0].username !== "ny2027_app"
    ) {
      throw new Error(
        "Unexpected database. Client creation stopped."
      );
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
        id: clients.id,
        name: clients.name,
        username: clients.username,
        companyName: clients.companyName,
      });

    if (!client) {
      throw new Error(
        "Username already exists."
      );
    }

    console.log("\nClient created successfully.");
    console.log("------------------------------");
    console.log("Name:", client.name);
    console.log("Company:", client.companyName ?? "-");
    console.log("Username:", client.username);
    console.log("Password:", password);
    console.log("------------------------------");
    console.log(
      "Save these credentials securely. The password cannot be retrieved later."
    );
  } finally {
    await pool.end();
  }
}

main().catch((error: unknown) => {
  console.error(
    error instanceof Error
      ? error.message
      : "Client creation failed."
  );

  process.exitCode = 1;
});
