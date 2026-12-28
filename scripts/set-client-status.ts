import { eq } from "drizzle-orm";

import { clients } from "../src/lib/db/schema";

import {
  withClientDatabase,
  handleScriptError,
} from "./lib/client-db";

async function main() {
  const [action, rawUsername] = process.argv.slice(2);

  if (
    !rawUsername ||
    !["activate", "deactivate"].includes(action)
  ) {
    throw new Error(
      "Usage: client:activate -- username OR client:deactivate -- username"
    );
  }

  const username = rawUsername.trim().toLowerCase();

  if (!/^[a-z0-9._-]{3,100}$/.test(username)) {
    throw new Error("Invalid username.");
  }

  const isActive = action === "activate";

  await withClientDatabase(async (db) => {
    const [client] = await db
      .update(clients)
      .set({
        isActive,
        updatedAt: new Date(),
      })
      .where(eq(clients.username, username))
      .returning({
        name: clients.name,
        username: clients.username,
        isActive: clients.isActive,
      });

    if (!client) {
      throw new Error("Client not found.");
    }

    console.log("\nClient status updated successfully.");
    console.log("Name:", client.name);
    console.log("Username:", client.username);
    console.log(
      "Status:",
      client.isActive ? "Active" : "Inactive"
    );
  });
}

main().catch(handleScriptError);
