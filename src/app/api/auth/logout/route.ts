import { NextResponse } from "next/server";

import { deleteSession } from "@/lib/auth/session";
import { isAllowedOrigin } from "@/lib/auth/request";

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({
      success: false,
      message: "Request not allowed.",
    }, {
      status: 403,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  }

  try {
    await deleteSession();

    return NextResponse.json({
      success: true,
      message: "Logged out successfully.",
      redirectTo: "/login",
    }, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json({
      success: false,
      message: "Unable to log out.",
    }, {
      status: 500,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  }
}
