import "server-only";

export function isAllowedOrigin(
  request: Request
): boolean {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;
  const origin = request.headers.get("origin");

  if (!appUrl || !origin) {
    return false;
  }

  try {
    return origin === new URL(appUrl).origin;
  } catch {
    return false;
  }
}

export async function readLoginBody(
  request: Request
): Promise<unknown> {
  const contentType =
    request.headers.get("content-type") ?? "";

  if (
    contentType.split(";")[0].trim().toLowerCase()
      !== "application/json"
  ) {
    throw new Error("Invalid content type.");
  }

  const reader = request.body?.getReader();

  if (!reader) {
    throw new Error("Missing request body.");
  }

  const decoder = new TextDecoder();
  let size = 0;
  let body = "";

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) {
        break;
      }

      size += value.byteLength;

      if (size > 4096) {
        await reader.cancel();
        throw new Error("Request body too large.");
      }

      body += decoder.decode(value, {
        stream: true,
      });
    }

    body += decoder.decode();

    return JSON.parse(body);
  } finally {
    reader.releaseLock();
  }
}
