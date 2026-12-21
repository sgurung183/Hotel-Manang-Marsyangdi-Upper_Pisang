import { LIMITS, validateInquiry, type InquiryResponse } from "../../src/lib/inquiry.ts";
import { guestAcknowledgment, formatSubmitted, headerSafe, hotelNotification } from "./email.ts";
import { RateLimiter } from "./ratelimit.ts";

export type InquiryEnv = {
  HOTEL_RESERVATION_EMAIL?: string;
  EMAIL_FROM_ADDRESS?: string;
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  /** Development only. Skips sending email and returns a clearly flagged mock success. */
  INQUIRY_MOCK_MODE?: string;
  /** Optional comma-separated extra allowed Origins (e.g. a preview domain). */
  ALLOWED_ORIGINS?: string;
};

export type Deps = {
  fetch: typeof fetch;
  now: () => Date;
  limiter: RateLimiter;
  /** Recent responses by idempotency key, so a retried request is not processed twice. */
  recent: Map<string, { at: number; status: number; body: InquiryResponse }>;
};

export const defaultDeps: Deps = {
  fetch: (...args) => fetch(...args),
  now: () => new Date(),
  limiter: new RateLimiter(),
  recent: new Map(),
};

const PLACEHOLDER_EMAIL = /@example\.(com|org|net)$/i;
const ADDRESS_ONLY = /^[^\s<>()\\,;:"[\]\r\n]+@[^\s<>()\\,;:"[\]\r\n]+\.[^\s<>()\\,;:"[\]\r\n]+$/;
const SAFE_KEY = /^[A-Za-z0-9_-]{8,64}$/;
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

function reply(status: number, body: InquiryResponse, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers },
  });
}

function fail(status: number, error: NonNullable<InquiryResponse["error"]>, message: string, extra: Partial<InquiryResponse> = {}, headers?: Record<string, string>) {
  return reply(status, { ok: false, error, message, ...extra }, headers);
}

async function makeReference(seed: string, now: Date): Promise<string> {
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(seed)));
  const code = Array.from(digest.slice(0, 6), (byte) => ALPHABET[byte % ALPHABET.length]).join("");
  const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu", year: "numeric", month: "2-digit", day: "2-digit" })
    .format(now)
    .replace(/-/g, "");
  return `MNG-${date}-${code}`;
}

function configProblem(env: InquiryEnv): string | null {
  const to = env.HOTEL_RESERVATION_EMAIL?.trim();
  const from = env.EMAIL_FROM_ADDRESS?.trim();
  if (!env.RESEND_API_KEY || !env.TURNSTILE_SECRET_KEY || !to || !from) return "missing configuration";
  if (!ADDRESS_ONLY.test(to) || PLACEHOLDER_EMAIL.test(to)) return "recipient is missing or a placeholder";
  if (/[\r\n]/.test(from)) return "invalid sender";
  return null;
}

async function verifyTurnstile(token: unknown, secret: string, ip: string | null, deps: Deps): Promise<boolean> {
  if (typeof token !== "string" || token.length === 0 || token.length > 2048) return false;
  const form = new URLSearchParams({ secret, response: token });
  if (ip) form.set("remoteip", ip);
  try {
    const response = await deps.fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    if (!response.ok) return false;
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch {
    return false;
  }
}

async function sendEmail(
  env: InquiryEnv,
  deps: Deps,
  message: { to: string; subject: string; html: string; text: string; replyTo?: string },
  idempotencyKey: string,
): Promise<boolean> {
  try {
    const response = await deps.fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey,
      },
      body: JSON.stringify({
        from: env.EMAIL_FROM_ADDRESS,
        to: [message.to],
        subject: message.subject,
        html: message.html,
        text: message.text,
        ...(message.replyTo ? { reply_to: message.replyTo } : {}),
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

export async function handleInquiry(request: Request, env: InquiryEnv, deps: Deps = defaultDeps): Promise<Response> {
  if (request.method !== "POST") {
    return fail(405, "bad_request", "Method not allowed.", {}, { Allow: "POST" });
  }

  // Only the site itself (or an explicitly allowed origin) may submit from a browser.
  const origin = request.headers.get("Origin");
  if (origin) {
    const allowed = new Set([new URL(request.url).origin, ...(env.ALLOWED_ORIGINS ?? "").split(",").map((o) => o.trim()).filter(Boolean)]);
    if (!allowed.has(origin)) return fail(403, "forbidden", "This request is not allowed.");
  }

  if (!(request.headers.get("Content-Type") ?? "").toLowerCase().startsWith("application/json")) {
    return fail(415, "bad_request", "Please send JSON.");
  }
  const declared = Number(request.headers.get("Content-Length") ?? "0");
  if (declared > LIMITS.maxBodyBytes) return fail(413, "bad_request", "The request is too large.");

  const mock = env.INQUIRY_MOCK_MODE === "true";
  if (!mock && configProblem(env)) {
    // Never pretend to succeed when email delivery is not configured.
    return fail(503, "not_configured", "Online inquiries are temporarily unavailable. Please contact the hotel directly.");
  }

  const ip = request.headers.get("CF-Connecting-IP");
  const nowDate = deps.now();
  const decision = deps.limiter.check(ip ?? "unknown", nowDate.getTime());
  if (!decision.allowed) {
    return fail(429, "rate_limited", "Too many requests. Please wait a moment before trying again.", { retryAfterSeconds: decision.retryAfterSeconds }, { "Retry-After": String(decision.retryAfterSeconds) });
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).length > LIMITS.maxBodyBytes) return fail(413, "bad_request", "The request is too large.");
  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(rawBody);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return fail(400, "bad_request", "The request could not be read.");
  }

  // Honeypot: real visitors never fill this hidden field. Acknowledge quietly and do nothing.
  if (typeof body.website === "string" && body.website.length > 0) {
    return reply(200, { ok: true, reference: "MNG-RECEIVED" });
  }

  const idempotencyHeader = request.headers.get("Idempotency-Key") ?? "";
  const idempotencyKey = SAFE_KEY.test(idempotencyHeader) ? idempotencyHeader : null;
  if (idempotencyKey) {
    const earlier = deps.recent.get(idempotencyKey);
    if (earlier && nowDate.getTime() - earlier.at < 10 * 60 * 1000) return reply(earlier.status, earlier.body);
  }

  const validation = validateInquiry(body, nowDate);
  if (!validation.ok) {
    return fail(400, "validation", "Please check the highlighted fields.", { fieldErrors: validation.errors });
  }

  const secret = env.TURNSTILE_SECRET_KEY;
  if (secret || !mock) {
    if (!(await verifyTurnstile(body.turnstileToken, secret ?? "", ip, deps))) {
      return fail(403, "turnstile", "We could not verify that you are human. Please try again.");
    }
  }

  const reference = await makeReference(idempotencyKey ?? crypto.randomUUID(), nowDate);
  const details = { reference, nights: validation.nights, submitted: formatSubmitted(nowDate), data: validation.data };

  let result: { status: number; body: InquiryResponse };
  if (mock) {
    result = { status: 200, body: { ok: true, reference, mock: true, acknowledgment: false } };
  } else {
    const hotel = hotelNotification(details);
    const delivered = await sendEmail(
      env,
      deps,
      { to: (env.HOTEL_RESERVATION_EMAIL as string).trim(), replyTo: validation.data.email, ...hotel },
      `inquiry-hotel-${reference}`,
    );
    if (!delivered) {
      return fail(502, "delivery_failed", "We could not send your inquiry. Please contact the hotel directly.");
    }
    // The hotel has the inquiry. A failed acknowledgment must not invite a duplicate submission.
    const guest = guestAcknowledgment(details);
    const acknowledged = await sendEmail(env, deps, { to: validation.data.email, ...guest }, `inquiry-guest-${reference}`);
    result = { status: 200, body: { ok: true, reference, acknowledgment: acknowledged } };
  }

  if (idempotencyKey) {
    deps.recent.set(idempotencyKey, { at: nowDate.getTime(), ...result });
    if (deps.recent.size > 500) deps.recent.clear();
  }
  return reply(result.status, result.body);
}

// Re-exported for tests and for callers that only need the sanitizer.
export { headerSafe };
