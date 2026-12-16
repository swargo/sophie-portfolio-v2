const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

const hits = new Map<string, { count: number; resetAt: number }>();

/**
 * Fixed-window limit of MAX_REQUESTS per WINDOW_MS for each key (an IP).
 *
 * State lives in this function instance's memory, so it slows down a single
 * abusive client but isn't a global guarantee across instances. Pair it with
 * a Vercel Firewall rate-limit rule for that.
 */
export function rateLimit(key: string, now = Date.now()) {
  for (const [k, entry] of hits) {
    if (entry.resetAt <= now) hits.delete(k);
  }

  const entry = hits.get(key);
  if (!entry) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true } as const;
  }
  if (entry.count >= MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000),
    } as const;
  }
  entry.count += 1;
  return { allowed: true } as const;
}
