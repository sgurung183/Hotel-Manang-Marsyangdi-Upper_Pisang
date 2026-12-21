/**
 * Best-effort, in-memory rate limiting for a Cloudflare Pages Function.
 *
 * LIMITATION: state lives in a single isolate and is lost when the isolate is recycled; separate isolates
 * do not share it. It slows casual abuse and accidental double submits but is not a hard guarantee.
 * Turnstile is the primary bot defence. For a hard limit, add a Cloudflare WAF rate-limiting rule on
 * POST /api/inquiry (see README).
 */
export type RateLimitDecision = { allowed: true } | { allowed: false; retryAfterSeconds: number };

export type RateLimitOptions = {
  /** Max submissions per client within `windowMs`. */
  perClientMax: number;
  windowMs: number;
  /** Minimum gap between two submissions from one client. */
  minGapMs: number;
  /** Max submissions across all clients per hour (limits notification flooding of the hotel inbox). */
  globalPerHourMax: number;
};

export const DEFAULT_LIMITS: RateLimitOptions = {
  perClientMax: 5,
  windowMs: 10 * 60 * 1000,
  minGapMs: 15 * 1000,
  globalPerHourMax: 100,
};

export class RateLimiter {
  private clients = new Map<string, number[]>();
  private global: number[] = [];
  private options: RateLimitOptions;

  constructor(options: RateLimitOptions = DEFAULT_LIMITS) {
    this.options = options;
  }

  check(clientId: string, now: number): RateLimitDecision {
    const { perClientMax, windowMs, minGapMs, globalPerHourMax } = this.options;
    const hits = (this.clients.get(clientId) ?? []).filter((time) => now - time < windowMs);
    this.global = this.global.filter((time) => now - time < 60 * 60 * 1000);

    const last = hits[hits.length - 1];
    if (last !== undefined && now - last < minGapMs) {
      return { allowed: false, retryAfterSeconds: Math.ceil((minGapMs - (now - last)) / 1000) };
    }
    if (hits.length >= perClientMax) {
      return { allowed: false, retryAfterSeconds: Math.ceil((windowMs - (now - hits[0])) / 1000) };
    }
    if (this.global.length >= globalPerHourMax) {
      return { allowed: false, retryAfterSeconds: Math.ceil((60 * 60 * 1000 - (now - this.global[0])) / 1000) };
    }

    hits.push(now);
    this.global.push(now);
    this.clients.set(clientId, hits);
    if (this.clients.size > 5000) this.clients.clear(); // bound memory
    return { allowed: true };
  }
}
