"use client";

import { useCallback, useRef, useState } from "react";
import { Turnstile, type TurnstileHandle } from "@/components/turnstile";
import { facebook, inquiryDisclaimer } from "@/content/site";
import {
  LIMITS,
  todayInNepal,
  validateInquiry,
  type FieldErrors,
  type InquiryField,
  type InquiryResponse,
} from "@/lib/inquiry";

const ENDPOINT = process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT ?? "/api/inquiry";
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

type Values = Record<InquiryField, string>;
const EMPTY: Values = { name: "", email: "", checkIn: "", checkOut: "", guests: "2", rooms: "1", phone: "", message: "" };

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; reference?: string; acknowledgment: boolean; mock: boolean }
  | { kind: "error"; message: string }
  | { kind: "rate_limited"; message: string };

export type Phone = { display: string; tel: string };

function Alternatives({ phones, email }: { phones: Phone[]; email: string | null }) {
  return (
    <p className="form-alternatives">
      You can also reach us directly:{" "}
      {phones.map((phone, index) => (
        <span key={phone.tel}>
          {index > 0 ? " · " : ""}
          <a href={`tel:${phone.tel}`}>{phone.display}</a>
        </span>
      ))}
      {email ? (
        <>
          {" · "}
          <a href={`mailto:${email}`}>{email}</a>
        </>
      ) : null}
      {" · "}
      <a href={facebook.messengerUrl} target="_blank" rel="noopener noreferrer">
        Messenger
      </a>
    </p>
  );
}

function Field({
  id,
  label,
  error,
  required,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`field ${error ? "has-error" : ""}`}>
      <label htmlFor={id}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : <span className="optional"> (optional)</span>}
      </label>
      {children}
      {hint && !error ? <small id={`${id}-hint`}>{hint}</small> : null}
      {error ? (
        <small className="field-error" id={`${id}-error`} role="alert">
          {error}
        </small>
      ) : null}
    </div>
  );
}

export function ReservationInquiryForm({ phones, email }: { phones: Phone[]; email: string | null }) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [token, setToken] = useState<string | null>(null);
  const [captchaFailed, setCaptchaFailed] = useState(false);
  // Computed on mount: this form only renders after a visitor opens it, so there is no static-HTML mismatch.
  const [today] = useState(() => todayInNepal());
  const idempotencyKey = useRef<string>("");
  const turnstile = useRef<TurnstileHandle | null>(null);
  const onCaptchaError = useCallback(() => setCaptchaFailed(true), []);
  const onToken = useCallback((value: string | null) => {
    setToken(value);
    if (value) setCaptchaFailed(false);
  }, []);

  const submitting = status.kind === "submitting";

  function update(field: InquiryField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const honeypot = (new FormData(event.currentTarget).get("website") as string) ?? "";
    const result = validateInquiry(values);
    if (!result.ok) {
      setErrors(result.errors);
      setStatus({ kind: "idle" });
      const first = (Object.keys(result.errors) as InquiryField[])[0];
      document.getElementById(`inquiry-${first}`)?.focus();
      return;
    }
    if (!token) {
      setStatus({ kind: "error", message: "Please complete the security check below, then send again." });
      return;
    }

    setErrors({});
    setStatus({ kind: "submitting" });
    idempotencyKey.current ||= crypto.randomUUID();

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": idempotencyKey.current },
        body: JSON.stringify({ ...result.data, turnstileToken: token, website: honeypot }),
      });
      const json = (await response.json().catch(() => ({}))) as InquiryResponse;

      if (response.ok && json.ok) {
        setStatus({ kind: "success", reference: json.reference, acknowledgment: json.acknowledgment !== false, mock: json.mock === true });
        return;
      }
      if (json.fieldErrors) setErrors(json.fieldErrors);
      if (response.status === 429) {
        setStatus({ kind: "rate_limited", message: json.message ?? "Too many requests. Please wait a moment and try again." });
      } else {
        setStatus({
          kind: "error",
          message:
            json.error === "validation"
              ? "Please check the highlighted fields."
              : (json.message ?? "We could not send your inquiry. Please try again or contact the hotel directly."),
        });
      }
    } catch {
      setStatus({ kind: "error", message: "We could not reach the server. Please check your connection and try again." });
    } finally {
      turnstile.current?.reset(); // tokens are single-use
    }
  }

  if (status.kind === "success") {
    return (
      <div className="inquiry-success" role="status">
        <h3 tabIndex={-1}>Thank you!</h3>
        <p>Thank you! Your reservation inquiry has been submitted. Our team will contact you directly regarding availability.</p>
        {status.reference ? <p className="reference">Reference: {status.reference}</p> : null}
        {!status.acknowledgment && !status.mock ? (
          <p>
            We could not send an acknowledgment email to you, but the hotel has received your inquiry, so there is no
            need to submit it again.
          </p>
        ) : null}
        {status.mock ? <p className="mock-note">Development mock mode: no email was sent.</p> : null}
        <p className="form-note">{inquiryDisclaimer}</p>
      </div>
    );
  }

  if (!SITE_KEY) {
    return (
      <div className="inquiry-unavailable" role="status">
        <h3 tabIndex={-1}>Online inquiries are not available right now</h3>
        <p>Please contact the hotel directly.</p>
        <Alternatives phones={phones} email={email} />
      </div>
    );
  }

  const describedBy = (field: InquiryField, hint?: boolean) =>
    [errors[field] ? `inquiry-${field}-error` : null, hint && !errors[field] ? `inquiry-${field}-hint` : null]
      .filter(Boolean)
      .join(" ") || undefined;
  const common = (field: InquiryField, hint?: boolean) => ({
    id: `inquiry-${field}`,
    name: field,
    value: values[field],
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": describedBy(field, hint),
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => update(field, event.target.value),
  });

  return (
    <form className="reservation-form" onSubmit={onSubmit} noValidate aria-labelledby="inquiry-heading">
      <h3 id="inquiry-heading" tabIndex={-1}>Inquire About Your Stay</h3>
      <p className="inquiry-disclaimer">{inquiryDisclaimer}</p>

      <div className="form-grid">
        <Field id="inquiry-name" label="Full name" required error={errors.name}>
          <input {...common("name")} type="text" autoComplete="name" maxLength={LIMITS.nameMax} required />
        </Field>
        <Field id="inquiry-email" label="Email address" required error={errors.email}>
          <input {...common("email")} type="email" autoComplete="email" maxLength={LIMITS.emailMax} required />
        </Field>
        <Field id="inquiry-checkIn" label="Check-in" required error={errors.checkIn}>
          <input {...common("checkIn")} type="date" min={today} required />
        </Field>
        <Field id="inquiry-checkOut" label="Check-out" required error={errors.checkOut}>
          <input {...common("checkOut")} type="date" min={values.checkIn > today ? values.checkIn : today} required />
        </Field>
        <Field id="inquiry-guests" label="Number of guests" required error={errors.guests}>
          <input {...common("guests")} type="number" inputMode="numeric" min={1} max={LIMITS.guestsMax} required />
        </Field>
        <Field id="inquiry-rooms" label="Number of rooms" required error={errors.rooms}>
          <input {...common("rooms")} type="number" inputMode="numeric" min={1} max={LIMITS.roomsMax} required />
        </Field>
        <Field id="inquiry-phone" label="Phone number" error={errors.phone} hint="Include the country code, for example +977 9812345678.">
          <input {...common("phone", true)} type="tel" autoComplete="tel" maxLength={LIMITS.phoneMax} />
        </Field>
      </div>

      <Field id="inquiry-message" label="Additional requests or message" error={errors.message}>
        <textarea {...common("message")} rows={4} maxLength={LIMITS.messageMax} />
      </Field>

      {/* Honeypot: hidden from people and assistive technology, tempting to bots. */}
      <div className="hp-field" aria-hidden="true">
        <label htmlFor="inquiry-website">Leave this field empty</label>
        <input id="inquiry-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <Turnstile siteKey={SITE_KEY} onToken={onToken} onError={onCaptchaError} handleRef={turnstile} />
      {captchaFailed ? (
        <p className="form-error" role="alert">
          The security check could not load. Please refresh the page or contact the hotel directly.
        </p>
      ) : null}

      <p className="form-note">
        We use the details you submit only to reply about your requested stay. Your inquiry is emailed to the hotel
        through our email provider (Resend) and screened by Cloudflare Turnstile. This website does not store it.
      </p>

      <div aria-live="polite">
        {status.kind === "error" || status.kind === "rate_limited" ? (
          <div className="form-error" role="alert">
            <p>{status.message}</p>
            <Alternatives phones={phones} email={email} />
          </div>
        ) : null}
      </div>

      <button type="submit" className="button button-primary form-submit" disabled={submitting}>
        {submitting ? "Sending…" : "Send Reservation Inquiry"}
      </button>
    </form>
  );
}
