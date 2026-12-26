import { SignJWT, jwtVerify } from "jose";
import { z } from "zod";

const ISSUER = "maestrominds-ny2027";
const AUDIENCE = "ny2027-client-portal";

const sessionPayloadSchema = z.object({
  sub: z.uuid(),
  role: z.literal("client"),
  iat: z.number(),
  exp: z.number(),
});

function getSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;

  if (!secret || !/^[a-fA-F0-9]{64}$/.test(secret)) {
    throw new Error(
      "JWT_SECRET must contain 32 random bytes encoded as hex."
    );
  }

  return new Uint8Array(Buffer.from(secret, "hex"));
}

export function getSessionTtlSeconds(): number {
  const hours = Number(
    process.env.SESSION_TTL_HOURS ?? "24"
  );

  if (
    !Number.isInteger(hours) ||
    hours < 1 ||
    hours > 168
  ) {
    throw new Error("Invalid session duration.");
  }

  return hours * 60 * 60;
}

export async function createSessionToken(
  clientId: string
): Promise<string> {
  const id = z.uuid().parse(clientId);
  const now = Math.floor(Date.now() / 1000);

  return new SignJWT({
    role: "client",
  })
    .setProtectedHeader({
      alg: "HS256",
      typ: "JWT",
    })
    .setSubject(id)
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setIssuedAt(now)
    .setExpirationTime(
      now + getSessionTtlSeconds()
    )
    .sign(getSecret());
}

export async function verifySessionToken(
  token: string
): Promise<{
  clientId: string;
  role: "client";
} | null> {
  const secret = getSecret();

  try {
    const { payload } = await jwtVerify(
      token,
      secret,
      {
        algorithms: ["HS256"],
        issuer: ISSUER,
        audience: AUDIENCE,
        requiredClaims: ["sub", "iat", "exp"],
      }
    );

    const result =
      sessionPayloadSchema.safeParse(payload);

    if (!result.success) {
      return null;
    }

    return {
      clientId: result.data.sub,
      role: result.data.role,
    };
  } catch {
    return null;
  }
}
