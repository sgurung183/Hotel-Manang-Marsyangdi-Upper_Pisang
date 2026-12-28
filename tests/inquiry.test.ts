import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { defaultDeps, handleInquiry, type Deps, type InquiryEnv } from "../functions/_shared/handler.ts";
import { RateLimiter } from "../functions/_shared/ratelimit.ts";
import { dayNumber, nightsBetween, todayInNepal, validateInquiry } from "../src/lib/inquiry.ts";

const NOW = new Date("2026-12-20T06:00:00Z"); // 2026-12-20 11:45 in Nepal
const goodBody = {
  name: "Ada Trekker",
  email: "ada@example.org",
  checkIn: "2027-03-10",
  checkOut: "2027-03-13",
  guests: 2,
  rooms: 1,
  phone: "+44 7700 900123",
  message: "Arriving late from Thorong La.",
  turnstileToken: "token",
};
const goodEnv: InquiryEnv = {
  HOTEL_RESERVATION_EMAIL: "hotel@realhotel.test",
  EMAIL_FROM_ADDRESS: "Hotel <noreply@realhotel.test>",
  RESEND_API_KEY: "re_test",
  TURNSTILE_SECRET_KEY: "secret",
};

type Call = { url: string; init?: RequestInit };
function setup(overrides: { turnstile?: boolean; resend?: Array<number> } = {}) {
  const calls: Call[] = [];
  const resend = [...(overrides.resend ?? [200, 200])];
  const deps: Deps = {
    now: () => NOW,
    limiter: new RateLimiter(),
    recent: new Map(),
    fetch: (async (url: string, init?: RequestInit) => {
      calls.push({ url: String(url), init });
      if (String(url).includes("turnstile")) {
        return new Response(JSON.stringify({ success: overrides.turnstile ?? true }));
      }
      return new Response("{}", { status: resend.shift() ?? 200 });
    }) as typeof fetch,
  };
  return { calls, deps };
}

function post(body: unknown, headers: Record<string, string> = {}, raw?: string) {
  return new Request("https://hotel.test/api/inquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json", "CF-Connecting-IP": "203.0.113.5", ...headers },
    body: raw ?? JSON.stringify(body),
  });
}

describe("validation", () => {
  it("accepts a good inquiry and counts nights", () => {
    const result = validateInquiry(goodBody, NOW);
    assert.equal(result.ok, true);
    if (result.ok) assert.equal(result.nights, 3);
  });
  it("uses Nepal's calendar date, not UTC", () => {
    assert.equal(todayInNepal(new Date("2026-12-19T19:00:00Z")), "2026-12-20"); // already the 20th in Nepal
    assert.equal(validateInquiry({ ...goodBody, checkIn: "2026-12-20", checkOut: "2026-12-21" }, new Date("2026-12-19T19:00:00Z")).ok, true);
    assert.equal(validateInquiry({ ...goodBody, checkIn: "2026-12-19", checkOut: "2026-12-21" }, new Date("2026-12-19T19:00:00Z")).ok, false);
  });
  it("rejects past, reversed, equal, impossible and overlong date ranges", () => {
    const bad = (patch: object) => validateInquiry({ ...goodBody, ...patch }, NOW);
    assert.equal(bad({ checkIn: "2026-12-19", checkOut: "2026-12-22" }).ok, false);
    assert.equal(bad({ checkOut: "2027-03-09" }).ok, false);
    assert.equal(bad({ checkOut: "2027-03-10" }).ok, false);
    assert.equal(bad({ checkIn: "2027-02-30" }).ok, false);
    assert.equal(bad({ checkIn: "10/03/2027" }).ok, false);
    assert.equal(bad({ checkOut: "2027-09-10" }).ok, false);
    assert.equal(bad({ checkIn: "2030-01-01", checkOut: "2030-01-03" }).ok, false);
  });
  it("rejects bad counts, emails, phones and header injection", () => {
    const bad = (patch: object) => validateInquiry({ ...goodBody, ...patch }, NOW);
    assert.equal(bad({ guests: 0 }).ok, false);
    assert.equal(bad({ guests: 21 }).ok, false);
    assert.equal(bad({ rooms: 1.5 }).ok, false);
    assert.equal(bad({ rooms: "abc" }).ok, false);
    assert.equal(bad({ email: "not-an-email" }).ok, false);
    assert.equal(bad({ email: "a@b.co\r\nBcc: evil@x.com" }).ok, false);
    assert.equal(bad({ name: "Ada\r\nBcc: evil@x.com" }).ok, false);
    assert.equal(bad({ phone: "9812345678" }).ok, false);
    assert.equal(bad({ message: "x".repeat(1501) }).ok, false);
    assert.equal(bad({ name: "A" }).ok, false);
  });
  it("treats phone and message as optional", () => {
    const { phone, message, ...rest } = goodBody;
    void phone; void message;
    assert.equal(validateInquiry(rest, NOW).ok, true);
  });
  it("date helpers reject non-dates", () => {
    assert.equal(dayNumber("2027-13-01"), null);
    assert.equal(nightsBetween("2027-03-10", "2027-03-13"), 3);
  });
});

describe("POST /api/inquiry", () => {
  it("sends the hotel email then the guest acknowledgment", async () => {
    const { calls, deps } = setup();
    const response = await handleInquiry(post(goodBody, { "Idempotency-Key": "abc12345-key" }), goodEnv, deps);
    const json = await response.json();
    assert.equal(response.status, 200);
    assert.equal(json.ok, true);
    assert.equal(json.acknowledgment, true);
    assert.match(json.reference, /^MNG-20261220-[A-Z0-9]{6}$/);
    const emails = calls.filter((c) => c.url.includes("resend"));
    assert.equal(emails.length, 2);
    const hotel = JSON.parse(String(emails[0].init?.body));
    assert.deepEqual(hotel.to, ["hotel@realhotel.test"]);
    assert.equal(hotel.reply_to, "ada@example.org");
    assert.equal(hotel.subject, "New Reservation Inquiry — Ada Trekker");
    assert.match(hotel.html, /Nights/);
    const guest = JSON.parse(String(emails[1].init?.body));
    assert.deepEqual(guest.to, ["ada@example.org"]);
    assert.equal(guest.subject, "Your Stay Inquiry — Hotel Manang Marshyangdi");
    assert.match(guest.text, /does not constitute a confirmed reservation/);
    assert.equal(JSON.stringify(calls).includes("re_test"), true); // key only in the Authorization header
    assert.equal(String(emails[0].init && (emails[0].init.headers as Record<string, string>)["Idempotency-Key"]).startsWith("inquiry-hotel-"), true);
  });
  it("escapes HTML supplied by the guest", async () => {
    const { calls, deps } = setup();
    await handleInquiry(post({ ...goodBody, message: "<script>alert(1)</script>" }), goodEnv, deps);
    const hotel = JSON.parse(String(calls.find((c) => c.url.includes("resend"))?.init?.body));
    assert.equal(hotel.html.includes("<script>"), false);
    assert.equal(hotel.html.includes("&lt;script&gt;"), true);
  });
  it("returns field errors for invalid input without sending email", async () => {
    const { calls, deps } = setup();
    const response = await handleInquiry(post({ ...goodBody, checkOut: "2027-03-01" }), goodEnv, deps);
    assert.equal(response.status, 400);
    assert.ok((await response.json()).fieldErrors.checkOut);
    assert.equal(calls.length, 0);
  });
  it("rejects a failed Turnstile check", async () => {
    const { calls, deps } = setup({ turnstile: false });
    const response = await handleInquiry(post(goodBody), goodEnv, deps);
    assert.equal(response.status, 403);
    assert.equal((await response.json()).error, "turnstile");
    assert.equal(calls.some((c) => c.url.includes("resend")), false);
    const missing = await handleInquiry(post({ ...goodBody, turnstileToken: "" }), goodEnv, setup().deps);
    assert.equal(missing.status, 403);
  });
  it("rate limits repeated submissions", async () => {
    const { deps } = setup();
    assert.equal((await handleInquiry(post(goodBody), goodEnv, deps)).status, 200);
    const second = await handleInquiry(post(goodBody), goodEnv, deps);
    assert.equal(second.status, 429);
    assert.ok(Number(second.headers.get("Retry-After")) > 0);
  });
  it("limits clients over the window and across the whole site", () => {
    const limiter = new RateLimiter({ perClientMax: 2, windowMs: 60_000, minGapMs: 0, globalPerHourMax: 3 });
    assert.equal(limiter.check("a", 0).allowed, true);
    assert.equal(limiter.check("a", 1).allowed, true);
    assert.equal(limiter.check("a", 2).allowed, false);
    assert.equal(limiter.check("b", 3).allowed, true);
    assert.equal(limiter.check("c", 4).allowed, false); // global cap
  });
  it("does not process a retried idempotency key twice", async () => {
    const { calls, deps } = setup();
    const headers = { "Idempotency-Key": "retry-key-0001" };
    const first = await (await handleInquiry(post(goodBody, headers), goodEnv, deps)).json();
    deps.limiter = new RateLimiter(); // isolate the idempotency check from the rate limit
    const second = await (await handleInquiry(post(goodBody, headers), goodEnv, deps)).json();
    assert.equal(first.reference, second.reference);
    assert.equal(calls.filter((c) => c.url.includes("resend")).length, 2);
  });
  it("refuses to pretend success when configuration is missing or a placeholder", async () => {
    for (const env of [{}, { ...goodEnv, RESEND_API_KEY: undefined }, { ...goodEnv, HOTEL_RESERVATION_EMAIL: "reservations@example.com" }]) {
      const { calls, deps } = setup();
      const response = await handleInquiry(post(goodBody), env, deps);
      assert.equal(response.status, 503);
      assert.equal((await response.json()).error, "not_configured");
      assert.equal(calls.length, 0);
    }
  });
  it("mock mode returns a flagged success and sends nothing", async () => {
    const { calls, deps } = setup();
    const response = await handleInquiry(post(goodBody), { INQUIRY_MOCK_MODE: "true", TURNSTILE_SECRET_KEY: "secret" }, deps);
    const json = await response.json();
    assert.equal(json.ok, true);
    assert.equal(json.mock, true);
    assert.equal(calls.some((c) => c.url.includes("resend")), false);
  });
  it("reports a delivery failure when the hotel email fails", async () => {
    const { deps } = setup({ resend: [500] });
    const response = await handleInquiry(post(goodBody), goodEnv, deps);
    assert.equal(response.status, 502);
    assert.equal((await response.json()).error, "delivery_failed");
  });
  it("still succeeds when only the guest acknowledgment fails", async () => {
    const { deps } = setup({ resend: [200, 500] });
    const json = await (await handleInquiry(post(goodBody), goodEnv, deps)).json();
    assert.equal(json.ok, true);
    assert.equal(json.acknowledgment, false);
  });
  it("blocks foreign origins, wrong content types, oversized and malformed bodies", async () => {
    const { deps } = setup();
    assert.equal((await handleInquiry(post(goodBody, { Origin: "https://evil.test" }), goodEnv, deps)).status, 403);
    assert.equal((await handleInquiry(post(goodBody, { "Content-Type": "text/plain" }), goodEnv, deps)).status, 415);
    assert.equal((await handleInquiry(post(null, {}, "x".repeat(9000)), goodEnv, setup().deps)).status, 413);
    assert.equal((await handleInquiry(post(null, {}, "{not json"), goodEnv, setup().deps)).status, 400);
    assert.equal((await handleInquiry(new Request("https://hotel.test/api/inquiry"), goodEnv, setup().deps)).status, 405);
    assert.equal((await handleInquiry(post(goodBody, { Origin: "https://hotel.test" }), goodEnv, setup().deps)).status, 200);
  });
  it("quietly ignores honeypot submissions", async () => {
    const { calls, deps } = setup();
    const response = await handleInquiry(post({ ...goodBody, website: "http://spam" }), goodEnv, deps);
    assert.equal(response.status, 200);
    assert.equal(calls.length, 0);
  });
  it("uses a default dependency bundle", () => {
    assert.ok(defaultDeps.limiter);
  });
});
