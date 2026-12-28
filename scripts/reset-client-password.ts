import { randomBytes } from "node:crypto";
import { eq } from "drizzle-orm";

import { clients } from "../src/lib/db/schema";
import { hashPassword } from "../src/lib/auth/password";

import {
  withClientDatabase,
  handleScriptError,
} from "./lib/client-db";

async function main() {
  const [rawUsername] = process.argv.slice(2);

  if (!rawUsername) {
    throw new Error(
      "Usage: npm run client:reset -- username"
    );
  }

  const username = rawUsername.trim().toLowerCase();

  if (!/^[a-z0-9._-]{3,100}$/.test(username)) {
    throw new Error("Invalid username.");
  }

  await withClientDatabase(async (db) => {
    const password = randomBytes(18).toString("base64url");

    const passwordHash = await hashPassword(password);

    const [client] = await db
      .update(clients)
      .set({
        passwordHash,
        updatedAt: new Date(),
      })
      .where(eq(clients.username, username))
      .returning({
        name: clients.name,
        username: clients.username,
      });

    if (!client) {
      throw new Error("Client not found.");
    }

    console.log("\nPassword reset successfully.");
    console.log("------------------------------");
    console.log("Name:", client.name);
    console.log("Username:", client.username);
    console.log("New Password:", password);
    console.log("------------------------------");
    console.log(
      "Save the new password securely. It cannot be retrieved later."
    );
  });
}

main().catch(handleScriptError);
