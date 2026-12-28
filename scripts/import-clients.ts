import { randomBytes } from "node:crypto";
import {
  readFile,
  writeFile,
  mkdir,
  unlink,
} from "node:fs/promises";
import { resolve, sep } from "node:path";

import { parse } from "csv-parse/sync";
import { stringify } from "csv-stringify/sync";
import { inArray } from "drizzle-orm";

import { clients, type NewClient } from "../src/lib/db/schema";
import { hashPassword } from "../src/lib/auth/password";
import { createClientSchema } from "../src/lib/auth/validation";

import {
  withClientDatabase,
  handleScriptError,
} from "./lib/client-db";

const MAX_CLIENTS = 500;

async function main() {
  const [inputFile] = process.argv.slice(2);

  if (!inputFile) {
    throw new Error(
      "Usage: npm run client:import -- private/imports/clients.csv"
    );
  }

  const importsDirectory = resolve("private/imports");
  const inputPath = resolve(inputFile);

  if (
    !inputPath.startsWith(importsDirectory + sep) ||
    !inputPath.toLowerCase().endsWith(".csv")
  ) {
    throw new Error(
      "Input must be a CSV file inside private/imports."
    );
  }

  const content = await readFile(inputPath, "utf8");

  if (Buffer.byteLength(content, "utf8") > 1024 * 1024) {
    throw new Error("CSV file exceeds the 1 MB limit.");
  }

  const records = parse(content, {
    bom: true,
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }) as Record<string, string>[];

  if (
    records.length === 0 ||
    records.length > MAX_CLIENTS
  ) {
    throw new Error(
      `CSV must contain between 1 and ${MAX_CLIENTS} clients.`
    );
  }

  const usernames = new Set<string>();

  const preparedClients = records.map((record, index) => {
    const password = randomBytes(18).toString("base64url");

    const result = createClientSchema.safeParse({
      name: record.name,
      companyName: record.companyName || undefined,
      username: record.username,
      password,
    });

    if (!result.success) {
      throw new Error(
        `Invalid client data in CSV record ${index + 1}.`
      );
    }

    const client = result.data;

    if (usernames.has(client.username)) {
      throw new Error(
        `Duplicate username in CSV: ${client.username}`
      );
    }

    usernames.add(client.username);

    return client;
  });

  await withClientDatabase(async (db) => {
    const existing = await db
      .select({
        username: clients.username,
      })
      .from(clients)
      .where(
        inArray(clients.username, [...usernames])
      );

    if (existing.length > 0) {
      throw new Error(
        "Existing usernames: " +
        existing.map((client) => client.username).join(", ")
      );
    }

    console.log(
      `Preparing ${preparedClients.length} client accounts...`
    );

    const databaseRecords: NewClient[] = [];

    for (const client of preparedClients) {
      databaseRecords.push({
        name: client.name,
        companyName: client.companyName || null,
        username: client.username,
        passwordHash: await hashPassword(client.password),
        isActive: true,
      });
    }

    const outputDirectory = resolve("private/credentials");

    await mkdir(outputDirectory, {
      recursive: true,
      mode: 0o700,
    });

    const timestamp = new Date()
      .toISOString()
      .replace(/[:.]/g, "-");

    const suffix = randomBytes(4).toString("hex");

    const outputPath = resolve(
      outputDirectory,
      `credentials-${timestamp}-${suffix}.csv`
    );

    const credentialsCsv = stringify(
      preparedClients.map((client) => ({
        name: client.name,
        companyName: client.companyName ?? "",
        username: client.username,
        password: client.password,
      })),
      {
        header: true,
        bom: true,
        escape_formulas: true,
        columns: [
          "name",
          "companyName",
          "username",
          "password",
        ],
      }
    );

    await writeFile(outputPath, credentialsCsv, {
      encoding: "utf8",
      flag: "wx",
      mode: 0o600,
    });

    try {
      await db.transaction(async (tx) => {
        await tx.insert(clients).values(databaseRecords);
      });
    } catch {
      await unlink(outputPath).catch(() => {
        console.error(
          "Could not remove the failed credential export:",
          outputPath
        );
      });

      throw new Error(
        "Database import failed. Check client records before retrying."
      );
    }

    console.log("\nBulk client creation successful.");
    console.log("Clients created:", preparedClients.length);
    console.log("Credentials file:", outputPath);

    console.log(
      "\nKeep this file private. Passwords cannot be retrieved from the database."
    );
  });
}

main().catch(handleScriptError);

