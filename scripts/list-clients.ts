import { desc } from "drizzle-orm";

import { clients } from "../src/lib/db/schema";

import {
  withClientDatabase,
  handleScriptError,
} from "./lib/client-db";

async function main() {
  await withClientDatabase(async (db) => {
    const records = await db
      .select({
        name: clients.name,
        companyName: clients.companyName,
        username: clients.username,
        isActive: clients.isActive,
        lastLoginAt: clients.lastLoginAt,
        createdAt: clients.createdAt,
      })
      .from(clients)
      .orderBy(desc(clients.createdAt));

    console.log("\n========== REGISTERED CLIENTS ==========\n");

    if (records.length === 0) {
      console.log("No clients registered.");
      return;
    }

    console.table(
      records.map((client) => ({
        Name: client.name,
        Company: client.companyName ?? "-",
        Username: client.username,
        Status: client.isActive ? "Active" : "Inactive",
        LastLogin:
          client.lastLoginAt?.toLocaleString("en-IN") ??
          "Never",
        Created:
          client.createdAt.toLocaleString("en-IN"),
      }))
    );

    console.log("Total clients:", records.length);

    console.log(
      "Active clients:",
      records.filter((client) => client.isActive).length
    );

    console.log(
      "Inactive clients:",
      records.filter((client) => !client.isActive).length
    );
  });
}

main().catch(handleScriptError);
