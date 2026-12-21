/**
 * Reservation inquiry validation, shared by the form (browser) and the Cloudflare Pages Function (server).
 * Keep this file free of framework imports so both environments can use it.
 */

export const LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  phoneMax: 24,
  messageMax: 1500,
  guestsMax: 20,
  roomsMax: 10,
  maxNights: 60,
  maxAdvanceDays: 730,
  maxBodyBytes: 8 * 1024,
} as const;

export type InquiryInput = {
  name: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  phone?: string;
  message?: string;
};

export type InquiryField = keyof InquiryInput;
export type FieldErrors = Partial<Record<InquiryField, string>>;

export type ValidationResult =
  | { ok: true; data: InquiryInput; nights: number }
  | { ok: false; errors: FieldErrors };

const EMAIL_PATTERN = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
const PHONE_PATTERN = /^\+[1-9][0-9 ()-]{5,22}$/;
const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
// Control characters (including CR/LF) are never allowed in single-line fields: blocks header injection.
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/;
// Multi-line message: allow \n and \r\n and tabs but nothing else.
const MESSAGE_FORBIDDEN = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;

/** Today's calendar date (YYYY-MM-DD) in Nepal (UTC+5:45), independent of the visitor's time zone. */
export function todayInNepal(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kathmandu",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Days since the Unix epoch for a real YYYY-MM-DD date, or null if the date does not exist. */
export function dayNumber(value: string): number | null {
  const match = DATE_PATTERN.exec(value);
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    return null;
  }
  return Math.round(date.getTime() / 86_400_000);
}

export function nightsBetween(checkIn: string, checkOut: string): number | null {
  const start = dayNumber(checkIn);
  const end = dayNumber(checkOut);
  return start === null || end === null ? null : end - start;
}

function toInteger(value: unknown): number | null {
  if (typeof value === "number") return Number.isInteger(value) ? value : null;
  if (typeof value === "string" && /^\d{1,3}$/.test(value.trim())) return Number(value.trim());
  return null;
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function validateInquiry(input: unknown, now: Date = new Date()): ValidationResult {
  const errors: FieldErrors = {};
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;

  const name = text(raw.name);
  if (name.length < LIMITS.nameMin) errors.name = "Please enter your full name.";
  else if (name.length > LIMITS.nameMax) errors.name = `Please keep your name under ${LIMITS.nameMax} characters.`;
  else if (CONTROL_CHARS.test(name)) errors.name = "Your name contains characters we cannot accept.";

  const email = text(raw.email);
  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > LIMITS.emailMax || CONTROL_CHARS.test(email) || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  const checkIn = text(raw.checkIn);
  const checkOut = text(raw.checkOut);
  const today = dayNumber(todayInNepal(now));
  const start = dayNumber(checkIn);
  const end = dayNumber(checkOut);

  if (!checkIn) errors.checkIn = "Please choose your check-in date.";
  else if (start === null) errors.checkIn = "Please enter a valid check-in date.";
  else if (today !== null && start < today) errors.checkIn = "Check-in cannot be in the past (Nepal time).";
  else if (today !== null && start - today > LIMITS.maxAdvanceDays) {
    errors.checkIn = "Please choose a check-in date within the next two years.";
  }

  if (!checkOut) errors.checkOut = "Please choose your check-out date.";
  else if (end === null) errors.checkOut = "Please enter a valid check-out date.";
  else if (start !== null && end <= start) errors.checkOut = "Check-out must be after check-in.";
  else if (start !== null && end - start > LIMITS.maxNights) {
    errors.checkOut = `For stays longer than ${LIMITS.maxNights} nights, please contact us directly.`;
  }

  const guests = toInteger(raw.guests);
  if (guests === null || guests < 1 || guests > LIMITS.guestsMax) {
    errors.guests = `Please enter between 1 and ${LIMITS.guestsMax} guests.`;
  }

  const rooms = toInteger(raw.rooms);
  if (rooms === null || rooms < 1 || rooms > LIMITS.roomsMax) {
    errors.rooms = `Please enter between 1 and ${LIMITS.roomsMax} rooms.`;
  }

  const phone = text(raw.phone);
  if (phone && (phone.length > LIMITS.phoneMax || !PHONE_PATTERN.test(phone))) {
    errors.phone = "Please include the country code, for example +977 9812345678.";
  }

  const message = typeof raw.message === "string" ? raw.message.trim() : "";
  if (message.length > LIMITS.messageMax) errors.message = `Please keep your message under ${LIMITS.messageMax} characters.`;
  else if (MESSAGE_FORBIDDEN.test(message)) errors.message = "Your message contains characters we cannot accept.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    nights: (end as number) - (start as number),
    data: {
      name,
      email,
      checkIn,
      checkOut,
      guests: guests as number,
      rooms: rooms as number,
      ...(phone ? { phone } : {}),
      ...(message ? { message } : {}),
    },
  };
}

/** Response shape of POST /api/inquiry. */
export type InquiryResponse = {
  ok: boolean;
  reference?: string;
  /** False when the hotel was notified but the guest acknowledgment email failed. */
  acknowledgment?: boolean;
  /** True only in explicit development mock mode: no email was sent. */
  mock?: boolean;
  error?: "validation" | "turnstile" | "rate_limited" | "not_configured" | "delivery_failed" | "bad_request" | "forbidden";
  message?: string;
  fieldErrors?: FieldErrors;
  retryAfterSeconds?: number;
};
