import { eq, sql, desc } from "drizzle-orm";

import {
  clients,
  greetingViews,
} from "../src/lib/db/schema";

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

        totalViews: sql<number>`
          count(${greetingViews.id})::int
        `,

        completedViews: sql<number>`
          count(${greetingViews.completedAt})::int
        `,

        lastViewedAt: sql<string | null>`
          max(${greetingViews.startedAt})::text
        `,
      })
      .from(clients)
      .leftJoin(
        greetingViews,
        eq(clients.id, greetingViews.clientId)
      )
      .groupBy(clients.id)
      .orderBy(desc(clients.createdAt));

    console.log("\n========== CLIENT ACTIVITY REPORT ==========\n");

    console.table(
      records.map((client) => ({
        Name: client.name,
        Company: client.companyName ?? "-",
        Username: client.username,
        Account: client.isActive ? "Active" : "Inactive",
        Views: client.totalViews,
        Completed: client.completedViews,

        GreetingStatus:
          client.completedViews > 0
            ? "Completed"
            : client.totalViews > 0
              ? "Started"
              : "Not viewed",

        LastLogin:
          client.lastLoginAt?.toLocaleString("en-IN") ??
          "Never",

        LastViewed:
          client.lastViewedAt
            ? new Date(client.lastViewedAt)
                .toLocaleString("en-IN")
            : "Never",
      }))
    );

    const totalViews = records.reduce(
      (sum, client) => sum + client.totalViews,
      0
    );

    const totalCompletions = records.reduce(
      (sum, client) => sum + client.completedViews,
      0
    );

    const viewedClients = records.filter(
      (client) => client.totalViews > 0
    ).length;

    const completedClients = records.filter(
      (client) => client.completedViews > 0
    ).length;

    console.log("\n========== SUMMARY ==========");
    console.log("Total clients:", records.length);
    console.log("Clients who viewed:", viewedClients);
    console.log("Clients who completed:", completedClients);
    console.log("Clients yet to view:", records.length - viewedClients);
    console.log("Total playback sessions:", totalViews);
    console.log("Completed playback sessions:", totalCompletions);

    console.log(
      "Client completion rate:",
      records.length > 0
        ? `${((completedClients / records.length) * 100).toFixed(1)}%`
        : "0%"
    );
  });
}

main().catch(handleScriptError);
