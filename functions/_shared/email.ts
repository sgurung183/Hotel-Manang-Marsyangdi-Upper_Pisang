import { contactChannels, hotel } from "../../src/content/site.ts";
import type { InquiryInput } from "../../src/lib/inquiry.ts";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Single-line, header-safe text: strips control characters and limits length. */
export function headerSafe(value: string, max = 80): string {
  return value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);
}

/** The hotel's public email, only when verified and not the placeholder. */
export function publicHotelEmail(): string | null {
  const { address, verified } = contactChannels.email;
  return verified && !/@example\.(com|org|net)$/i.test(address) ? address : null;
}

function formatDate(value: string): string {
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, month - 1, day)),
  );
}

export function formatSubmitted(now: Date): string {
  return `${new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Kathmandu",
  }).format(now)} (Nepal time)`;
}

type Details = { reference: string; nights: number; submitted: string; data: InquiryInput };

function rows(details: Details, includeContact: boolean): Array<[string, string]> {
  const { data, nights, reference, submitted } = details;
  const list: Array<[string, string]> = [["Inquiry reference", reference]];
  if (includeContact) {
    list.push(["Guest name", data.name], ["Email", data.email], ["Phone", data.phone ?? "Not provided"]);
  }
  list.push(
    ["Check-in", formatDate(data.checkIn)],
    ["Check-out", formatDate(data.checkOut)],
    ["Nights", String(nights)],
    ["Guests", String(data.guests)],
    ["Rooms", String(data.rooms)],
    ["Additional requests", data.message ?? "None"],
    ["Submitted", submitted],
  );
  return list;
}

function table(list: Array<[string, string]>): string {
  const body = list
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 16px 8px 0;color:#68645B;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td><td style="padding:8px 0;color:#292D28;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  return `<table role="presentation" style="border-collapse:collapse;font-size:15px">${body}</table>`;
}

function shell(content: string): string {
  return `<div style="background:#F7F3EA;padding:24px;font-family:Arial,Helvetica,sans-serif"><div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #D8CDBB;padding:28px"><p style="margin:0 0 20px;font-family:Georgia,serif;font-size:22px;color:#263D32">${escapeHtml(hotel.name)}</p>${content}</div></div>`;
}

export function hotelNotification(details: Details) {
  const list = rows(details, true);
  return {
    subject: `New Reservation Inquiry — ${headerSafe(details.data.name)}`,
    html: shell(
      `<p style="margin:0 0 16px;color:#292D28">A guest has sent a reservation inquiry through the website. Reply to this email to answer them directly.</p>${table(list)}`,
    ),
    text: `New reservation inquiry\n\n${list.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nReply to this email to answer the guest directly.`,
  };
}

export function guestAcknowledgment(details: Details) {
  const list = rows(details, false);
  const email = publicHotelEmail();
  const phones = contactChannels.phones.map((phone) => phone.display).join(" · ");
  const contactLines = [phones, email, hotel.locationLine].filter(Boolean) as string[];
  const greeting = `Dear ${headerSafe(details.data.name, 100)},`;
  const paragraphs = [
    "Thank you for considering Hotel Manang Marshyangdi for your stay in Upper Pisang, Nepal.",
    "We have received your reservation inquiry. Our team will review your requested dates and contact you directly regarding room availability and reservation details.",
    "Please note that this acknowledgment does not constitute a confirmed reservation.",
    "We look forward to welcoming you to the Himalayas.",
  ];
  return {
    subject: "Your Stay Inquiry — Hotel Manang Marshyangdi",
    html: shell(
      `<p style="margin:0 0 16px">${escapeHtml(greeting)}</p>${paragraphs
        .map((p) => `<p style="margin:0 0 16px;color:#292D28;line-height:1.6">${escapeHtml(p)}</p>`)
        .join("")}<p style="margin:24px 0 8px;color:#263D32;font-weight:bold">Your inquiry</p>${table(list)}<p style="margin:24px 0 4px;color:#292D28">Warm regards,<br>${escapeHtml(hotel.name)}<br>${escapeHtml(hotel.locationLine)}</p><p style="margin:16px 0 0;color:#68645B;font-size:14px">${contactLines.map(escapeHtml).join("<br>")}</p>`,
    ),
    text: `${greeting}\n\n${paragraphs.join("\n\n")}\n\nYour inquiry\n${list.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nWarm regards,\n${hotel.name}\n${hotel.locationLine}\n\n${contactLines.join("\n")}`,
  };
}
