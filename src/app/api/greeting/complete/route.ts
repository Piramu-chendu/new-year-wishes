import { NextResponse } from "next/server";
import { and, eq, isNull } from "drizzle-orm";
import { z } from "zod";

import { db } from "@/lib/db";
import { greetingViews } from "@/lib/db/schema";
import { getAuthenticatedClient } from "@/lib/auth/session";
import {
  isAllowedOrigin,
  readLoginBody,
} from "@/lib/auth/request";

const completionSchema = z.object({
  viewId: z.string().uuid(),
}).strict();

function respond(body: object, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return respond(
      { success: false, message: "Request not allowed." },
      403
    );
  }

  try {
    const client = await getAuthenticatedClient();

    if (!client) {
      return respond(
        { success: false, message: "Unauthorized." },
        401
      );
    }

    let body: unknown;

    try {
      body = await readLoginBody(request);
    } catch {
      return respond(
        { success: false, message: "Invalid request." },
        400
      );
    }

    const validation = completionSchema.safeParse(body);

    if (!validation.success) {
      return respond(
        { success: false, message: "Invalid view ID." },
        400
      );
    }

    const { viewId } = validation.data;

    const [updated] = await db
      .update(greetingViews)
      .set({
        completedAt: new Date(),
      })
      .where(
        and(
          eq(greetingViews.id, viewId),
          eq(greetingViews.clientId, client.id),
          isNull(greetingViews.completedAt)
        )
      )
      .returning({
        id: greetingViews.id,
      });

    if (!updated) {
      const [existing] = await db
        .select({
          completedAt: greetingViews.completedAt,
        })
        .from(greetingViews)
        .where(
          and(
            eq(greetingViews.id, viewId),
            eq(greetingViews.clientId, client.id)
          )
        )
        .limit(1);

      if (!existing) {
        return respond(
          { success: false, message: "View not found." },
          404
        );
      }

      if (!existing.completedAt) {
        return respond(
          { success: false, message: "Unable to complete view." },
          409
        );
      }
    }

    return respond({
      success: true,
      message: "Greeting completion recorded.",
    });
  } catch {
    console.error("Unable to record greeting completion.");

    return respond(
      {
        success: false,
        message: "Unable to record completion.",
      },
      500
    );
  }
}
