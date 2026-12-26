import { randomBytes } from "node:crypto";
import assert from "node:assert/strict";

import {
  hashPassword,
  verifyPassword,
} from "../src/lib/auth/password";

import {
  loginSchema,
  createClientSchema,
} from "../src/lib/auth/validation";

async function main() {
  const password = randomBytes(18).toString("base64url");

  const passwordHash = await hashPassword(password);

  assert.notEqual(passwordHash, password);
  console.log("PASS: Password hashing");

  assert.equal(
    await verifyPassword(password, passwordHash),
    true
  );
  console.log("PASS: Correct password verification");

  assert.equal(
    await verifyPassword("incorrect-password", passwordHash),
    false
  );
  console.log("PASS: Incorrect password rejected");

  await assert.rejects(() => hashPassword("short"));
  console.log("PASS: Weak password rejected");

  await assert.rejects(() => hashPassword("a".repeat(73)));
  console.log("PASS: Oversized password rejected");

  const login = loginSchema.parse({
    username: "  TEST.CLIENT  ",
    password,
  });

  assert.equal(login.username, "test.client");
  assert.equal(login.password, password);
  console.log("PASS: Login input validation");

  assert.equal(
    loginSchema.safeParse({
      username: "",
      password: "",
    }).success,
    false
  );
  console.log("PASS: Empty credentials rejected");

  assert.equal(
    createClientSchema.safeParse({
      name: "Test Client",
      username: "test.client",
      password,
    }).success,
    true
  );
  console.log("PASS: Client input validation");

  console.log("\nAll authentication utility tests passed.");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
