import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";

import { db } from "@/lib/db";
import { clients } from "@/lib/db/schema";

import {
  hashPassword,
  verifyPassword,
} from "@/lib/auth/password";

import { loginSchema } from "@/lib/auth/validation";
import { createSession } from "@/lib/auth/session";

import {
  checkLoginRateLimit,
  clearLoginRateLimit,
} from "@/lib/auth/rate-limit";

import {
  isAllowedOrigin,
  readLoginBody,
} from "@/lib/auth/request";

let dummyHashPromise: Promise<string> | undefined;

function getDummyHash() {
  dummyHashPromise ??= hashPassword(
    "dummy-account-not-a-real-password"
  );

  return dummyHashPromise;
}

function respond(
  body: object,
  status = 200,
  headers: Record<string, string> = {}
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return respond({
      success: false,
      message: "Request not allowed.",
    }, 403);
  }

  let body: unknown;

  try {
    body = await readLoginBody(request);
  } catch {
    return respond({
      success: false,
      message: "Invalid login request.",
    }, 400);
  }

  const validation = loginSchema.safeParse(body);

  if (!validation.success) {
    return respond({
      success: false,
      message: "Please enter valid credentials.",
    }, 400);
  }

  const { username, password } = validation.data;

  const rateLimit = checkLoginRateLimit(username);

  if (!rateLimit.allowed) {
    return respond({
      success: false,
      message: "Too many login attempts. Please try again later.",
    }, 429, {
      "Retry-After": String(rateLimit.retryAfter),
    });
  }

  try {
    const [client] = await db
      .select({
        id: clients.id,
        passwordHash: clients.passwordHash,
        isActive: clients.isActive,
      })
      .from(clients)
      .where(eq(clients.username, username))
      .limit(1);

    const passwordHash =
      client?.passwordHash ?? await getDummyHash();

    const passwordValid = await verifyPassword(
      password,
      passwordHash
    );

    if (
      !client ||
      !client.isActive ||
      !passwordValid
    ) {
      return respond({
        success: false,
        message: "Invalid username or password.",
      }, 401);
    }

    const now = new Date();

    const [updatedClient] = await db
      .update(clients)
      .set({
        lastLoginAt: now,
        updatedAt: now,
      })
      .where(
        and(
          eq(clients.id, client.id),
          eq(clients.isActive, true),
          eq(clients.passwordHash, client.passwordHash)
        )
      )
      .returning({
        id: clients.id,
      });

    if (!updatedClient) {
      return respond({
        success: false,
        message: "Invalid username or password.",
      }, 401);
    }

    await createSession(updatedClient.id);

    clearLoginRateLimit(username);

    return respond({
      success: true,
      message: "Login successful.",
      redirectTo: "/greeting",
    });
  } catch {
    console.error("Client login failed.");

    return respond({
      success: false,
      message: "Unable to sign in. Please try again.",
    }, 500);
  }
}
