export function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20.3l1.2-4.2A8.5 8.5 0 1 1 20.5 11.7Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M8.3 7.7c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.3.1.5-.1.7l-.5.6c-.2.2-.1.4.1.7.5.8 1.2 1.5 2 2 .3.2.5.2.7.1l.8-.9c.2-.2.4-.2.7-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.2-.6 1.5-.4.4-1 .6-1.7.5-.7-.1-1.6-.4-2.8-1.1a9.3 9.3 0 0 1-3.4-3.5c-.7-1.2-.8-2.2-.7-2.8.1-.3.3-.5.5-.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function WifiIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M3 9.5a14 14 0 0 1 18 0M6 13a9 9 0 0 1 12 0M9 16.5a4.5 4.5 0 0 1 6 0" />
      <circle cx="12" cy="19.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 5.2 5.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function ShowerIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M5 20V8a4 4 0 0 1 7-2.6M12 5.4l3.2 3.2M9.5 11.5l6-6 3 3-6 6Z" />
      <path d="M14 16.5v1M17 15.5v1M11 17.5v1" />
    </svg>
  );
}

const HANDSET =
  "M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 5.2 5.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z";

/** Simplified Viber mark in brand purple. Swap for the official asset if brand guidelines require it. */
export function ViberIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2.2c-4.9 0-8.3.9-9.5 5.3-.4 1.7-.4 3.5 0 5.2.6 2.3 2.1 3.4 3.8 3.9v3.9l3.2-2.7c.8.1 1.6.2 2.5.2 4.9 0 8.3-.9 9.5-5.3.4-1.7.4-3.5 0-5.2C20.3 3.1 16.9 2.2 12 2.2Z"
        fill="#7360F2"
      />
      <path d={HANDSET} transform="translate(4.6 4.2) scale(.62)" fill="#fff" />
    </svg>
  );
}

/** Simplified WhatsApp mark in brand green. Swap for the official asset if brand guidelines require it. */
export function WhatsAppBrandIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20.3l1.2-4.2A8.5 8.5 0 1 1 20.5 11.7Z" fill="#25D366" />
      <path d={HANDSET} transform="translate(5.2 4.6) scale(.62)" fill="#fff" />
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <path d="m3.5 7 8.5 6.5L20.5 7" />
    </svg>
  );
}

const LINE = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function FlameIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...LINE}>
      <path d="M12 3c.8 3 4.5 5 4.5 9.5a4.5 4.5 0 0 1-9 0c0-1.7.7-2.9 1.7-3.9.2 1.2.8 1.9 1.6 2C10.4 8.2 11 5.4 12 3Z" />
      <path d="M12 20a2 2 0 0 1-2-2c0-1.2 1-1.8 2-3 1 1.2 2 1.8 2 3a2 2 0 0 1-2 2Z" />
    </svg>
  );
}

export function UtensilsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...LINE}>
      <path d="M5 3v5a2.5 2.5 0 0 0 5 0V3M7.5 3v18" />
      <path d="M18 21V3c-2.2 1.4-3.5 4-3.5 7.5V14H18" />
    </svg>
  );
}

export function MountainIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...LINE}>
      <path d="M2.5 19.5 9 8l4 7 2.5-4 6 8.5Z" />
      <path d="m7.5 11 1.5 1.5 1.5-1" />
    </svg>
  );
}

export function ArmchairIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...LINE}>
      <path d="M6 11V8a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3" />
      <path d="M3.5 13.5a2 2 0 0 1 4 0V15h9v-1.5a2 2 0 0 1 4 0V19h-17Z" />
      <path d="M6 19v2M18 19v2" />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...LINE}>
      <path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 0 0-13 0c0 5.4 6.5 11 6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  );
}

export function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...LINE}>
      <path d="M14 8.5h2.2V5.2H14c-2.2 0-3.6 1.5-3.6 3.7v2H8v3.2h2.4V21h3.4v-6.9h2.3l.5-3.2h-2.8V9.2c0-.5.3-.7.8-.7Z" />
    </svg>
  );
}

export function MessengerIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...LINE}>
      <path d="M12 3C7 3 3.2 6.6 3.2 11.2c0 2.6 1.2 4.8 3.200 6.3V21l3.100-1.7c.8.200 1.600.3 2.500.3 5 0 8.800-3.600 8.800-8.200S17 3 12 3Z" />
      <path d="m7.300 13.600 3-3.200 2.200 2 3.200-2.800-3 3.400-2.200-2.100-3.200 2.700Z" />
    </svg>
  );
}

export function ViberLineIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...LINE}>
      <path d="M12 2.700c-4.700 0-7.900.8-9 5-.4 1.600-.4 3.300 0 4.900.6 2.200 2 3.200 3.600 3.700v3.700l3-2.500c.8.100 1.500.2 2.400.2 4.700 0 7.900-.8 9-5 .4-1.600.4-3.300 0-4.900-1.100-4.200-4.300-5.100-9-5.100Z" />
      <path d="M9 7.500c-.5 0-1 .6-.9 1.400.3 1.7 1.900 3.700 3.900 4.600.7.300 1.400-.1 1.7-.6l.2-.5-1.500-.9-.6.500c-.9-.4-1.600-1.100-2-2l.5-.5-.7-1.500Z" />
    </svg>
  );
}

/** Small mountain-range outline used as the footer's brand motif. */
export function MountainRangeIcon() {
  return (
    <svg viewBox="0 0 64 24" aria-hidden="true" {...LINE}>
      <path d="M2 21 17 6l7 8 5-5 10 12" />
      <path d="M26 21 40 5l6 7 4-4 12 13" />
      <path d="m14 9 3 2.500L20 9" />
    </svg>
  );
}

/** Solid glyphs for places where the outline icons are too faint (footer social buttons). */
export function FacebookSolidIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M13.5 21v-8.3h2.8l.4-3.3h-3.2V7.3c0-.9.3-1.6 1.6-1.6h1.7V2.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.3h2.8V21z" />
    </svg>
  );
}

export function MessengerSolidIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M12 2C6.5 2 2 6.1 2 11.3c0 2.9 1.4 5.500 3.600 7.200V22l3.300-1.800c1 .3 2 .4 3.100.4 5.500 0 10-4.100 10-9.300S17.500 2 12 2Zm1 12.300-2.500-2.700-4.900 2.700 5.400-5.700 2.600 2.700 4.800-2.700z"
      />
    </svg>
  );
}