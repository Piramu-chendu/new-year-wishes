import { NextResponse } from "next/server";

import { db } from "@/lib/db";
import { greetingViews } from "@/lib/db/schema";
import { getAuthenticatedClient } from "@/lib/auth/session";
import { isAllowedOrigin } from "@/lib/auth/request";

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

    const [view] = await db
      .insert(greetingViews)
      .values({
        clientId: client.id,
      })
      .returning({
        id: greetingViews.id,
      });

    return respond({
      success: true,
      viewId: view.id,
    }, 201);
  } catch {
    console.error("Unable to record greeting start.");

    return respond(
      {
        success: false,
        message: "Unable to record viewing activity.",
      },
      500
    );
  }
}
