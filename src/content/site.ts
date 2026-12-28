export const hotel = {
  name: "Hotel Manang Marshyangdi",
  locationTagline: "Upper Pisang · Manang · Nepal",
  village: "Upper Pisang",
  district: "Manang",
  country: "Nepal",
  region: "Annapurna Circuit",
  /** One-line location used in the contact section, footer and emails. */
  locationLine: "Upper Pisang, Manang, Nepal",
  /** Owner-confirmed landmark. Reuse wherever the hotel's position is described. */
  landmark: { label: "Nearby landmark", text: "Directly opposite Pisang School" },
  /** Location description used in the "Find us" section. */
  locationDescription:
    "Nestled in the Himalayan village of Upper Pisang, Hotel Manang Marshyangdi is located along the Annapurna Circuit in the Manang district of Nepal, directly opposite Pisang School.",
} as const;

/** Single source of truth for public contact details. Components, the footer, structured data and the
 * inquiry emails all read from here. Flip `verified` to publish a channel. */
export const contactChannels = {
  /** Owner-provided telephone numbers (reconfirm they are current before launch). */
  phones: [
    { display: "+977 9813432745", tel: "+9779813432745" },
    { display: "+977 9846229535", tel: "+9779846229535" },
  ],
  /** Viber and WhatsApp numbers are NOT confirmed yet. Candidates only; hidden in production until verified. */
  viber: { number: "+9779813432745", verified: false },
  whatsapp: { number: "+9779813432745", verified: false },
  /** Temporary placeholder. Never published or emailed in production until replaced and verified. */
  email: { address: "reservations@example.com", verified: false },
  /** Pin supplied by the owner from Google Maps (Plus Code J582+GQ Pisang). */
  coordinates: { latitude: 28.616430967129485, longitude: 84.15186695504848 } as {
    latitude: number;
    longitude: number;
  } | null,
  plusCode: "J582+GQ Pisang",
  /** Landmark description supplied by the owner. No distances have been confirmed. */
  landmark: "Opposite the Pisang school and health post.",
};

/** Official Facebook page supplied by the owner. m.me opens Messenger directly. */
export const facebook = {
  profileUrl: "https://www.facebook.com/profile.php?id=100076464880373",
  messengerUrl: "https://m.me/100076464880373",
};

export const primaryNav = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Gallery", href: "/gallery" },
  { label: "Location", href: "/location" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNav = [...primaryNav, { label: "FAQ", href: "/faq" }] as const;

/** Primary reservation CTAs open the inline inquiry form on the contact page. */
export const inquiryPath = "/contact#inquiry";
export const inquiryLabel = "Inquire About a Stay";

export const seo = {
  home: {
    title: "Hotel Manang Marshyangdi | Upper Pisang, Annapurna Circuit",
    description:
      "Hotel Manang Marshyangdi is a family-operated hotel in Upper Pisang, Manang, on the Annapurna Circuit in Nepal.",
  },
  rooms: {
    title: "Rooms and accommodation",
    description:
      "Accommodation in Upper Pisang at Hotel Manang Marshyangdi. Room types, facilities, and prices are published only after the hotel confirms them.",
  },
  dining: {
    title: "Restaurant and dining",
    description:
      "Traditional dining at Hotel Manang Marshyangdi in Upper Pisang, Manang: home-cooked meals prepared over a wood-fired hearth, in a dining room warmed by a wood-burning stove.",
  },
  gallery: {
    title: "Gallery",
    description:
      "Gallery for Hotel Manang Marshyangdi in Upper Pisang, Manang. Photographs of the hotel, rooms, dining room, food, and Upper Pisang.",
  },
  location: {
    title: "Location",
    description:
      "Hotel Manang Marshyangdi is in Upper Pisang, Manang, Nepal, on the Annapurna Circuit. Directions and coordinates will be added when the hotel confirms them.",
  },
  contact: {
    title: "Contact and reservations",
    description:
      "Contact Hotel Manang Marshyangdi in Upper Pisang, Manang. Call, WhatsApp or message the family directly. Reservations and prices are confirmed directly by management.",
  },
  faq: {
    title: "Trekker FAQ",
    description:
      "Questions about staying at Hotel Manang Marshyangdi in Upper Pisang. Find answers about rooms, meals, Wi-Fi, location and reservations.",
  },
} as const;

export const publicPaths = [
  "/",
  "/rooms",
  "/dining",
  "/gallery",
  "/location",
  "/contact",
  "/faq",
] as const;

export type RoomListing = {
  id: string;
  name: string;
  summary: string;
  beds: string | null;
  occupancy: string | null;
  bathroom: string | null;
  facilities: string[] | null;
  price: string | null;
  notes: string | null;
  imageLabel: string;
};

/** No room names, prices, or facilities are invented. One shell until the hotel sends the real list. */
export const rooms: RoomListing[] = [
  {
    id: "awaiting-details",
    name: "Room details to be confirmed",
    summary:
      "Each confirmed room type will show its name, photographs, beds, occupancy, bathroom, facilities, and price. None of those details have been provided yet.",
    beds: null,
    occupancy: null,
    bathroom: null,
    facilities: null,
    price: null,
    notes: null,
    imageLabel: "Room photograph placeholder",
  },
];

export type FaqItem = {
  question: string;
  /** Null means the hotel has not verified an answer yet. */
  answer: string | null;
};

export const faqs: FaqItem[] = [
  {
    question: "What types of rooms are available?",
    answer:
      "We offer double-bed rooms and single-bed rooms.",
  },
  {
    question: "Is hot water available?",
    answer:
      "Hot showers are included in your stay. Additional hot water is available for an extra charge.",
  },
  {
    question: "Is Wi-Fi available?",
    answer:
      "Yes. Free Wi-Fi is available for guests staying with us.",
  },
  {
    question: "Can I get vegetarian meals?",
    answer:
      "Yes. We are happy to prepare vegetarian meals for you.",
  },
  {
    question: "Are blankets provided?",
    answer:
      "Yes. Each room has the basic necessities, including a pillow and a blanket.",
  },
  {
    question: "Can I charge electronic devices?",
    answer:
      "Yes. Our rooms have electrical outlets for charging your devices.",
  },
  {
    question: "How do I get to the hotel?",
    answer:
      "Hotel Manang Marshyangdi is in Upper Pisang, Manang, Nepal, on the Annapurna Circuit. The hotel is directly opposite the Pisang school and health post.",
  },
  {
    question: "How do I reserve a room?",
    answer:
      "Contact the hotel directly by telephone or Facebook Messenger (see the contact page). There is no online booking: management confirms availability and prices directly with you.",
  },
];

export const inquiryDisclaimer =
  "This is a reservation inquiry, not a confirmed booking. Our team will contact you directly to confirm availability and reservation details.";

export function siteOrigin() {
  return process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
}
