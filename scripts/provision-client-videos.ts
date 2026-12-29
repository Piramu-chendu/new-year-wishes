import { randomBytes } from "node:crypto";
import {
  readFileSync,
  existsSync,
  mkdirSync,
  writeFileSync,
  appendFileSync,
} from "node:fs";
import { join } from "node:path";
import { parse } from "dotenv";
import { Pool } from "pg";
import { v2 as cloudinary } from "cloudinary";
import { stringify } from "csv-stringify/sync";
import { hashPassword } from "../src/lib/auth/password";

const localEnv = parse(readFileSync(".env.local"));
const previewEnv = parse(readFileSync(".env.preview.local"));

const entries = [
  ["jv consulting _(venkatesan).mp4", "Venkateshan", "JV Consulting", "jvconsulting.venkateshan"],
  ["Antarveda _(Mahalakshmi).mp4", "Mahalakshmi", "Antarveda", "antarveda.mahalakshmi"],
  ["Autistically yours (Heather).mp4", "Heather", "Autistically Yours", "autisticallyyours.heather"],
  ["Bellayin__(Norma).mp4", "Norma", "Bellayin", "bellayin.norma"],
  ["Bergeron tax services (Bruce).mp4", "Bruce", "Bergeron Tax Services", "bergeron.bruce"],
  ["German bharatham _(Ramakrishnan).mp4", "Ramakrishnan", "German Bharatham", "germanbharatham.ramakrishnan"],
  ["Glonix electronics (Anish).mp4", "Anish", "Glonix Electronics", "glonix.anish"],
  ["Larsun labs_(Girish).mp4", "Girish", "Larsun Labs", "larsunlabs.girish"],
  ["Maestrominds .....mp4", "Maestrominds", "Maestrominds", "maestrominds"],
  ["Music tutorship _(Vijay).mp4", "Vijay", "Music Tutorship", "musictutorship.vijay"],
  ["Naturefreshfoods_(Lavanya).mp4", "Lavanya", "Nature Fresh Foods", "naturefreshfoods.lavanya"],
  ["One more mile (Ewan).mp4", "Ewan", "One More Mile", "onemoremile.ewan"],
  ["Tamilpreneur _(Shyam Siddharth).mp4", "Shyam Siddharth", "Tamilpreneur", "tamilpreneur.shyam"],
];

const website =
  "https://newyear2027-maestrominds.vercel.app";

const videoFolder = join("private", "client-videos");
const credentialsFolder = join("private", "credentials");

async function main() {
  const requestedUsername = process.argv[2];

  const selected = requestedUsername
    ? entries.filter(entry => entry[3] === requestedUsername)
    : entries;

  if (!selected.length) {
    throw new Error("No matching client.");
  }

  const databaseUrl = previewEnv.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("Preview database URL missing.");
  }

  const url = new URL(databaseUrl);

  if (
    url.pathname !== "/new_year_wishes_preview" ||
    !url.hostname.endsWith(".neon.tech") ||
    url.hostname.includes("-pooler") ||
    url.username !== "neondb_owner" ||
    url.searchParams.get("sslmode") !== "verify-full"
  ) {
    throw new Error("Unexpected database target.");
  }

  for (const [filename] of selected) {
    if (!existsSync(join(videoFolder, filename))) {
      throw new Error(`Missing video: ${filename}`);
    }
  }

  if (
    !localEnv.CLOUDINARY_CLOUD_NAME ||
    !localEnv.CLOUDINARY_API_KEY ||
    !localEnv.CLOUDINARY_API_SECRET
  ) {
    throw new Error("Cloudinary credentials missing.");
  }

  cloudinary.config({
    cloud_name: localEnv.CLOUDINARY_CLOUD_NAME,
    api_key: localEnv.CLOUDINARY_API_KEY,
    api_secret: localEnv.CLOUDINARY_API_SECRET,
    secure: true,
  });

  const pool = new Pool({
    connectionString: databaseUrl,
    max: 1,
    connectionTimeoutMillis: 15000,
  });

  try {
    const identity = await pool.query(
      "SELECT current_database() AS database, current_user AS username"
    );

    if (
      identity.rows[0].database !== "new_year_wishes_preview" ||
      identity.rows[0].username !== "neondb_owner"
    ) {
      throw new Error("Database identity mismatch.");
    }

    const existing = await pool.query(
      "SELECT username FROM clients WHERE username = ANY($1::text[])",
      [selected.map(entry => entry[3])]
    );

    const existingUsers = new Set(
      existing.rows.map(row => row.username)
    );

    const pending = selected.filter(
      entry => !existingUsers.has(entry[3])
    );

    if (!pending.length) {
      console.log("All selected accounts already exist.");
      return;
    }

    mkdirSync(credentialsFolder, { recursive: true });

    const stamp = new Date()
      .toISOString()
      .replace(/[:.]/g, "-");

    const csvPath = join(
      credentialsFolder,
      `new-year-credentials-${stamp}.csv`
    );

    writeFileSync(
      csvPath,
      "\uFEFF" + stringify([
        ["Project", "Client Name", "Website", "Username", "Password", "Video ID"]
      ]),
      { flag: "wx", mode: 0o600 }
    );

    console.log("Private credentials file:", csvPath);

    for (const [filename, name, project, username] of pending) {
      console.log(`\nUploading: ${project} - ${name}`);

      const publicId =
        `new-year-wishes-2027/${randomBytes(18).toString("hex")}`;

      const upload = await cloudinary.uploader.upload(
        join(videoFolder, filename),
        {
          resource_type: "video",
          type: "authenticated",
          asset_folder: "new-year-wishes-2027",
          public_id: publicId,
          overwrite: false,
        }
      );

      if (
        upload.type !== "authenticated" ||
        upload.resource_type !== "video" ||
        upload.format !== "mp4" ||
        upload.public_id !== publicId
      ) {
        throw new Error("Unexpected uploaded asset configuration.");
      }

      console.log("Authenticated upload successful.");

      const password =
        "Ny!" + randomBytes(15).toString("base64url");

      const passwordHash = await hashPassword(password);

      // Save credentials before inserting the account.
      // If insertion fails, this row must be reconciled.
      appendFileSync(
        csvPath,
        stringify([
          [project, name, website, username, password, publicId]
        ], { escape_formulas: true })
      );

      await pool.query(
        `INSERT INTO clients
          (name, company_name, username, password_hash,
           video_public_id, is_active)
         VALUES ($1, $2, $3, $4, $5, true)`,
        [
          name,
          project,
          username,
          passwordHash,
          publicId,
        ]
      );

      console.log("Client created:", username);
    }

    console.log("\n========== COMPLETED ==========");
    console.log("Accounts created:", pending.length);
    console.log("Existing accounts skipped:", existingUsers.size);
    console.log("Credentials saved privately:", csvPath);

  } finally {
    await pool.end();
  }
}

main().catch((error: unknown) => {
  console.error(
    "Provisioning stopped:",
    error instanceof Error ? error.name : "Unknown error"
  );
  console.error("Check completed accounts and the private CSV before retrying.");
  process.exitCode = 1;
});

