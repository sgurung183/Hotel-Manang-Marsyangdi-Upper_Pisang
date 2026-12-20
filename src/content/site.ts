export const hotel = {
  name: "Hotel Manang Marsyangdi",
  locationTagline: "Upper Pisang · Manang · Nepal",
  village: "Upper Pisang",
  district: "Manang",
  country: "Nepal",
  region: "Annapurna Circuit",
} as const;

export const contactChannels = {
  phone: null as string | null,
  email: null as string | null,
  /** Digits only, country code included, no plus sign. Null until the hotel provides it. */
  whatsappE164: null as string | null,
  coordinates: null as { latitude: number; longitude: number } | null,
};

export const primaryNav = [
  { label: "Stay", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Location", href: "/location" },
] as const;

export const footerNav = [
  ...primaryNav,
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
] as const;

export const inquiryPath = "/contact";

export const seo = {
  home: {
    title: "Hotel Manang Marsyangdi | Upper Pisang, Manang",
    description:
      "Hotel Manang Marsyangdi is a family-operated hotel in Upper Pisang, Manang, on the Annapurna Circuit in Nepal.",
  },
  rooms: {
    title: "Rooms and accommodation",
    description:
      "Accommodation in Upper Pisang at Hotel Manang Marsyangdi. Room types, facilities, and prices are published only after the hotel confirms them.",
  },
  dining: {
    title: "Restaurant and dining",
    description:
      "Dining at Hotel Manang Marsyangdi in Upper Pisang, Manang. Nepali meals, breakfast, and drinks will be described when the hotel confirms the menu.",
  },
  gallery: {
    title: "Gallery",
    description:
      "Gallery for Hotel Manang Marsyangdi in Upper Pisang, Manang. Property photographs will replace these labeled placeholders.",
  },
  about: {
    title: "About us",
    description:
      "About Hotel Manang Marsyangdi, a family-operated hotel in Upper Pisang, Manang, Nepal, on the Annapurna Circuit.",
  },
  location: {
    title: "Location",
    description:
      "Hotel Manang Marsyangdi is in Upper Pisang, Manang, Nepal, on the Annapurna Circuit. Directions and coordinates will be added when the hotel confirms them.",
  },
  contact: {
    title: "Contact and reservation inquiry",
    description:
      "Contact Hotel Manang Marsyangdi in Upper Pisang, Manang. A reservation inquiry does not guarantee a room until the hotel confirms availability.",
  },
  faq: {
    title: "Trekker FAQ",
    description:
      "Questions about staying at Hotel Manang Marsyangdi in Upper Pisang. Answers appear only after the hotel verifies them.",
  },
} as const;

export const publicPaths = [
  "/",
  "/rooms",
  "/dining",
  "/gallery",
  "/about",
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

export const diningTopics = [
  {
    title: "Traditional Nepali food",
    text: "This section is reserved for the hotel’s Nepali dishes. Specific dishes are not listed until the kitchen confirms them.",
  },
  {
    title: "Dal bhat",
    text: "Dal bhat will be described here if the hotel confirms it is served, including what a meal includes.",
  },
  {
    title: "Breakfast",
    text: "Breakfast hours and what is offered will be added after the hotel confirms them.",
  },
  {
    title: "Vegetarian options",
    text: "Vegetarian choices will be listed only after the hotel confirms what the kitchen can prepare.",
  },
  {
    title: "Tea and coffee",
    text: "Tea and coffee service will be described when the hotel confirms what is available.",
  },
] as const;

export const galleryCategories = [
  "Hotel exterior",
  "Rooms",
  "Restaurant",
  "Food",
  "Mountain scenery",
  "Upper Pisang village",
  "Surrounding landscapes",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryItem = {
  id: string;
  category: GalleryCategory;
  alt: string;
  label: string;
  /** Set when a real property photograph is available. */
  src: string | null;
};

export const galleryItems: GalleryItem[] = [
  { id: "photo-1", category: "Hotel exterior", src: "/images/lodge-gateway.webp", label: "The lodge's ornate gateway and sign", alt: "The lodge's ornate gateway and sign." },
  { id: "photo-2", category: "Hotel exterior", src: "/images/aerial-view-compound.webp", label: "Aerial view of the hotel compound", alt: "Aerial view of the hotel compound." },
  { id: "photo-3", category: "Rooms", src: "/images/room-two-beds.webp", label: "Wood-panelled room with two beds and an attached bathroom", alt: "Wood-panelled room with two beds and an attached bathroom." },
  { id: "photo-4", category: "Restaurant", src: "/images/dining-room-stove.webp", label: "Dining room with a central stove", alt: "Dining room with a central stove." },
  { id: "photo-5", category: "Restaurant", src: "/images/dining-room-copperware.webp", label: "Dining room with copperware and mountain views", alt: "Dining room with copperware and mountain views." },
  { id: "photo-6", category: "Restaurant", src: "/images/dining-floral-textiles.webp", label: "Window tables with floral place mats", alt: "Window tables with floral place mats." },
  { id: "photo-7", category: "Restaurant", src: "/images/hearth-kitchen.webp", label: "Cooking on the hearth in the hotel kitchen", alt: "Cooking on the hearth in the hotel kitchen." },
  { id: "photo-8", category: "Food", src: "/images/nepali-meal-floral-plates.webp", label: "A traditional Nepali meal on floral plates", alt: "A traditional Nepali meal on floral plates." },
  { id: "photo-9", category: "Food", src: "/images/plated-meal-soup.webp", label: "A plated meal with soup and greens", alt: "A plated meal with soup and greens." },
  { id: "photo-10", category: "Mountain scenery", src: "/images/golden-peaks-stone-lodge.webp", label: "Golden light on snow-capped peaks above the stone lodge", alt: "Golden light on snow-capped peaks above the stone lodge." },
  { id: "photo-11", category: "Mountain scenery", src: "/images/prayer-flags-snowy-peaks.webp", label: "Prayer flags and snow-capped peaks", alt: "Prayer flags and snow-capped peaks." },
  { id: "photo-12", category: "Upper Pisang village", src: "/images/snowy-hillside-village.webp", label: "Upper Pisang village and colourful cabins under light snow", alt: "Upper Pisang village and colourful cabins under light snow." },
  { id: "photo-13", category: "Surrounding landscapes", src: "/images/alpine-village-snowy-peaks.webp", label: "A snow-capped peak above a guesthouse and garden", alt: "A snow-capped peak above a guesthouse and garden." },
];

export type FaqItem = {
  question: string;
  /** Null means the hotel has not verified an answer yet. */
  answer: string | null;
};

export const faqs: FaqItem[] = [
  {
    question: "What types of rooms are available?",
    answer: null,
  },
  {
    question: "Is hot water available?",
    answer: null,
  },
  {
    question: "Is Wi-Fi available?",
    answer: null,
  },
  {
    question: "Can I get vegetarian meals?",
    answer: null,
  },
  {
    question: "Are blankets provided?",
    answer: null,
  },
  {
    question: "Can I charge electronic devices?",
    answer: null,
  },
  {
    question: "How do I get to the hotel?",
    answer:
      "Hotel Manang Marsyangdi is in Upper Pisang, Manang, Nepal, on the Annapurna Circuit. Step-by-step directions have not been confirmed yet.",
  },
  {
    question: "How do I request a reservation?",
    answer:
      "Use the reservation inquiry form on the contact page once submissions are open. Submitting an inquiry does not guarantee a reservation. The hotel contacts you and confirms availability itself. Phone, email, and WhatsApp are not published yet.",
  },
];

export const inquiryDisclaimer =
  "Submitting an inquiry does not guarantee a reservation. Our team will contact you to confirm availability.";

export function getWhatsAppLink(message?: string): { href: string; external: boolean } {
  if (!contactChannels.whatsappE164) {
    return { href: "/contact#whatsapp", external: false };
  }

  const base = `https://wa.me/${contactChannels.whatsappE164}`;
  if (!message) {
    return { href: base, external: true };
  }

  return { href: `${base}?text=${encodeURIComponent(message)}`, external: true };
}

export function siteOrigin() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}
