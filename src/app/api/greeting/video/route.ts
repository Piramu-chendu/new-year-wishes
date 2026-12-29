import { NextResponse } from "next/server";
import { getAuthenticatedClient } from "@/lib/auth/session";
import { getCloudinary } from "@/lib/cloudinary";



const headers = {
  "Cache-Control": "private, no-store, max-age=0",
};

export async function GET() {
  try {
    const client = await getAuthenticatedClient();

    if (!client) {
      return NextResponse.json(
        { message: "Authentication required." },
        { status: 401, headers }
      );
    }

    if (!client.videoPublicId) {
      return NextResponse.json(
        { message: "No video assigned." },
        { status: 404, headers }
      );
    }

    const cloudinary = getCloudinary();

    const videoUrl = cloudinary.utils.private_download_url(
      client.videoPublicId,
      "mp4",
      {
        resource_type: "video",
        type: "authenticated",
        attachment: false,
        expires_at: Math.floor(Date.now() / 1000) + 900,
      }
    );

    return NextResponse.redirect(videoUrl, {
      status: 307,
      headers,
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to load your video." },
      { status: 500, headers }
    );
  }
}

