import "server-only";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const MAX_ENTRIES = 10000;

type Attempt = {
  count: number;
  expiresAt: number;
};

const attempts = new Map<string, Attempt>();

export function checkLoginRateLimit(
  key: string
): {
  allowed: boolean;
  retryAfter: number;
} {
  const now = Date.now();

  for (const [entryKey, entry] of attempts) {
    if (entry.expiresAt <= now) {
      attempts.delete(entryKey);
    }
  }

  const existing = attempts.get(key);

  if (existing) {
    if (existing.count >= MAX_ATTEMPTS) {
      return {
        allowed: false,
        retryAfter: Math.ceil(
          (existing.expiresAt - now) / 1000
        ),
      };
    }

    existing.count += 1;

    return {
      allowed: true,
      retryAfter: 0,
    };
  }

  if (attempts.size >= MAX_ENTRIES) {
    return {
      allowed: false,
      retryAfter: 60,
    };
  }

  attempts.set(key, {
    count: 1,
    expiresAt: now + WINDOW_MS,
  });

  return {
    allowed: true,
    retryAfter: 0,
  };
}

export function clearLoginRateLimit(
  key: string
): void {
  attempts.delete(key);
}
