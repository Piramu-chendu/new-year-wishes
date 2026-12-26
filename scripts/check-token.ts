import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { config } from "dotenv";
import { SignJWT } from "jose";

import {
  createSessionToken,
  verifySessionToken,
  getSessionTtlSeconds,
} from "../src/lib/auth/token";

config({
  path: ".env.local",
  quiet: true,
});

async function main() {
  const clientId = randomUUID();

  const token = await createSessionToken(clientId);

  assert.equal(token.split(".").length, 3);
  console.log("PASS: JWT generated");

  const session = await verifySessionToken(token);

  assert.equal(session?.clientId, clientId);
  assert.equal(session?.role, "client");
  console.log("PASS: Valid JWT verified");

  assert.equal(
    getSessionTtlSeconds(),
    86400
  );
  console.log("PASS: 24-hour session duration");

  assert.equal(
    await verifySessionToken("invalid-token"),
    null
  );
  console.log("PASS: Invalid JWT rejected");

  const parts = token.split(".");

  parts[2] =
    (parts[2][0] === "a" ? "b" : "a") +
    parts[2].slice(1);

  assert.equal(
    await verifySessionToken(parts.join(".")),
    null
  );
  console.log("PASS: Tampered JWT rejected");

  const secret = new Uint8Array(
    Buffer.from(process.env.JWT_SECRET!, "hex")
  );

  const now = Math.floor(Date.now() / 1000);

  const expiredToken = await new SignJWT({
    role: "client",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(clientId)
    .setIssuer("maestrominds-ny2027")
    .setAudience("ny2027-client-portal")
    .setIssuedAt(now - 3600)
    .setExpirationTime(now - 60)
    .sign(secret);

  assert.equal(
    await verifySessionToken(expiredToken),
    null
  );
  console.log("PASS: Expired JWT rejected");

  const wrongAudienceToken = await new SignJWT({
    role: "client",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(clientId)
    .setIssuer("maestrominds-ny2027")
    .setAudience("another-application")
    .setIssuedAt(now)
    .setExpirationTime(now + 3600)
    .sign(secret);

  assert.equal(
    await verifySessionToken(wrongAudienceToken),
    null
  );
  console.log("PASS: Incorrect audience rejected");

  console.log("\nAll JWT tests passed.");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
