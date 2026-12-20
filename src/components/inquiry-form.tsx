"use client";

import { useState } from "react";
import { contactChannels, hotel, inquiryDisclaimer } from "@/content/site";

export function InquiryForm() {
  const [notice, setNotice] = useState<string | null>(null);

  function openWhatsApp(form: HTMLFormElement) {
    const data = new FormData(form);
    if (String(data.get("company_website") ?? "").trim()) {
      setNotice("This inquiry could not be prepared.");
      return;
    }

    const lines = [
      `Hello ${hotel.name}, I would like to ask about a stay.`,
      fieldLine("Name", data.get("fullName")),
      fieldLine("Email", data.get("email")),
      fieldLine(
        "Phone",
        [data.get("countryCode"), data.get("phone")].filter(Boolean).join(" "),
      ),
      fieldLine("Check-in", data.get("checkIn")),
      fieldLine("Check-out", data.get("checkOut")),
      fieldLine("Guests", data.get("guests")),
      fieldLine("Room preference", data.get("roomPreference")),
      fieldLine("Message", data.get("message")),
    ].filter(Boolean);

    if (!contactChannels.whatsappE164) {
      setNotice("The hotel’s WhatsApp number has not been published yet. Nothing was sent.");
      return;
    }

    const href = `https://wa.me/${contactChannels.whatsappE164}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(href, "_blank", "noopener,noreferrer");
    setNotice("WhatsApp is open on your device. Nothing is sent until you send the message there.");
  }

  return (
    <form
      className="inquiry-form"
      onSubmit={(event) => {
        event.preventDefault();
        setNotice("The inquiry form is not accepting submissions yet. Nothing was sent.");
      }}
      aria-describedby="inquiry-disclaimer"
      noValidate
    >
      <p id="inquiry-disclaimer" className="inquiry-disclaimer">
        {inquiryDisclaimer}
      </p>
      <p className="form-note">
        This form is not connected yet. The send button does not submit your inquiry.
      </p>

      <div className="form-grid">
        <label>
          Full name
          <input name="fullName" type="text" autoComplete="name" />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" />
        </label>
        <label>
          Country code
          <input name="countryCode" type="text" inputMode="tel" autoComplete="tel-country-code" placeholder="+ country code" />
        </label>
        <label>
          Phone number
          <input name="phone" type="tel" autoComplete="tel-national" />
        </label>
        <label>
          Check-in date
          <input name="checkIn" type="date" />
        </label>
        <label>
          Check-out date
          <input name="checkOut" type="date" />
        </label>
        <label>
          Number of guests
          <input name="guests" type="number" min={1} inputMode="numeric" />
        </label>
        <label>
          Room preference
          <input name="roomPreference" type="text" placeholder="Optional. Room types are not listed yet." />
        </label>
      </div>

      <label>
        Message
        <textarea name="message" rows={5} />
      </label>

      <label className="hp-field">
        Company website
        <input name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </label>

      <div className="form-actions">
        <button type="submit" disabled>
          Send inquiry
        </button>
        <button
          type="button"
          className="button-quiet"
          onClick={(event) => openWhatsApp(event.currentTarget.form!)}
        >
          Open WhatsApp
        </button>
      </div>
      <p className="form-note">
        Open WhatsApp only when you choose it. It does not send a message by itself.
      </p>
      {notice ? (
        <p className="form-notice" role="status">
          {notice}
        </p>
      ) : null}
    </form>
  );
}

function fieldLine(label: string, value: FormDataEntryValue | null) {
  const text = String(value ?? "").trim();
  return text ? `${label}: ${text}` : "";
}
