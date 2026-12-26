import { hash, compare } from "bcryptjs";

const SALT_ROUNDS = 12;

export async function hashPassword(
  password: string
): Promise<string> {
  if (password.length < 12) {
    throw new Error(
      "Password must contain at least 12 characters."
    );
  }

  if (Buffer.byteLength(password, "utf8") > 72) {
    throw new Error(
      "Password must not exceed 72 bytes."
    );
  }

  return hash(password, SALT_ROUNDS);
}

export async function verifyPassword(
  password: string,
  passwordHash: string
): Promise<boolean> {
  if (
    !password ||
    !passwordHash ||
    Buffer.byteLength(password, "utf8") > 72
  ) {
    return false;
  }

  return compare(password, passwordHash);
}
