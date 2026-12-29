import "server-only";

import { cookies } from "next/headers";
import { and, eq } from "drizzle-orm";

import { db } from "@/lib/db";
import { clients } from "@/lib/db/schema";

import {
  createSessionToken,
  verifySessionToken,
  getSessionTtlSeconds,
} from "./token";

function getCookieName(): string {
  return process.env.SESSION_COOKIE_NAME
    ?? "ny2027_session";
}

function getCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
  };
}

export async function createSession(
  clientId: string
): Promise<void> {
  const token = await createSessionToken(clientId);

  const cookieStore = await cookies();

  cookieStore.set(getCookieName(), token, {
    ...getCookieOptions(),
    maxAge: getSessionTtlSeconds(),
  });
}

export async function getSession() {
  const cookieStore = await cookies();

  const token = cookieStore.get(
    getCookieName()
  )?.value;

  if (!token) {
    return null;
  }

  return verifySessionToken(token);
}

export async function getAuthenticatedClient() {
  const session = await getSession();

  if (!session) {
    return null;
  }

  const [client] = await db
    .select({
      id: clients.id,
      name: clients.name,
      companyName: clients.companyName,
      username: clients.username,
      videoPublicId: clients.videoPublicId,
    })
    .from(clients)
    .where(
      and(
        eq(clients.id, session.clientId),
        eq(clients.isActive, true)
      )
    )
    .limit(1);

  return client ?? null;
}

export async function deleteSession(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set(getCookieName(), "", {
    ...getCookieOptions(),
    maxAge: 0,
    expires: new Date(0),
  });
}

