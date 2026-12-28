import { contactChannels, hotel } from "@/content/site";

export type ChannelId = "viber" | "whatsapp" | "email" | "telephone";

export type Channel = {
  id: ChannelId;
  label: string;
  caption: string;
  /** Direct link. Null for telephone, which offers a choice of numbers instead. */
  href: string | null;
  /** Value shown (and copyable) as a fallback. */
  value: string | null;
  /** True when shown only because development preview is on. Never true in production. */
  preview: boolean;
};

export const WHATSAPP_MESSAGE =
  "Hello, I am interested in staying at Hotel Manang Marshyangdi in Upper Pisang. Could you please provide information about room availability?";
export const EMAIL_SUBJECT = "Reservation Inquiry — Hotel Manang Marshyangdi";

/** Development-only: show every channel, including unverified ones, to preview the full layout. */
const previewEnabled =
  process.env.NODE_ENV !== "production" && process.env.NEXT_PUBLIC_CONTACT_PREVIEW === "true";

const digits = (value: string) => value.replace(/\D/g, "");

/** Channels in display order. Unverified channels are omitted in production. */
export function getChannels(): Channel[] {
  const { viber, whatsapp, email } = contactChannels;
  const list: Channel[] = [];

  if (viber.verified || previewEnabled) {
    list.push({
      id: "viber",
      label: "Viber",
      caption: "Chat with us",
      href: `viber://chat?number=${encodeURIComponent(viber.number)}`,
      value: viber.number,
      preview: !viber.verified,
    });
  }
  if (whatsapp.verified || previewEnabled) {
    list.push({
      id: "whatsapp",
      label: "WhatsApp",
      caption: "Send a message",
      href: `https://wa.me/${digits(whatsapp.number)}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
      value: whatsapp.number,
      preview: !whatsapp.verified,
    });
  }
  if (email.verified || previewEnabled) {
    list.push({
      id: "email",
      label: "Email",
      caption: "Send an inquiry",
      href: `mailto:${email.address}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`,
      value: email.address,
      preview: !email.verified,
    });
  }
  list.push({ id: "telephone", label: "Telephone", caption: "Speak with our team", href: null, value: null, preview: false });
  return list;
}

/** Verified public email, or null. The placeholder is never returned in production. */
export function getPublicEmail(): string | null {
  const { address, verified } = contactChannels.email;
  return verified ? address : null;
}

export const locationLine = hotel.locationLine;
