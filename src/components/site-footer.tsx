import Link from "next/link";
import { contactChannels, facebook, hotel, inquiryLabel, inquiryPath } from "@/content/site";
import { siteCredit } from "@/content/credit";
import { photoNote } from "@/content/photo-note";
import { getChannels, getPublicEmail } from "@/lib/contact";
import { CopyrightYear } from "@/components/copyright-year";
import {
  FacebookSolidIcon,
  MailIcon,
  MessengerSolidIcon,
  MountainRangeIcon,
  PhoneIcon,
  PinIcon,
  ViberLineIcon,
  WhatsAppIcon,
} from "@/components/icons";

const explore = [
  { label: "Home", href: "/" },
  { label: "Rooms & Accommodation", href: "/rooms" },
  { label: "Restaurant & Dining", href: "/dining" },
  { label: "Gallery", href: "/gallery" },
  { label: "Location", href: "/location" },
] as const;

export function SiteFooter() {
  const publicEmail = getPublicEmail();
  // Only verified channels are returned in production, so no unverified link can appear here.
  const channels = getChannels();
  const viber = channels.find((c) => c.id === "viber");
  const whatsapp = channels.find((c) => c.id === "whatsapp");

  const social = [
    { label: "Facebook", href: facebook.profileUrl, icon: <FacebookSolidIcon /> },
    { label: "Messenger", href: facebook.messengerUrl, icon: <MessengerSolidIcon /> },
    ...(viber?.href ? [{ label: "Viber", href: viber.href, icon: <ViberLineIcon /> }] : []),
    ...(whatsapp?.href ? [{ label: "WhatsApp", href: whatsapp.href, icon: <WhatsAppIcon /> }] : []),
  ];

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <MountainRangeIcon />
          <p className="footer-name">{hotel.name}</p>
          <p className="footer-tagline-caps">Upper Pisang · Nepal</p>
        </div>

        <div className="footer-columns">
          <nav className="footer-col" aria-labelledby="footer-explore">
            <h2 id="footer-explore">Explore</h2>
            <ul>
              {explore.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col" role="group" aria-labelledby="footer-contact">
            <h2 id="footer-contact">Get in touch</h2>
            <ul className="footer-contact">
              <li>
                <PinIcon />
                <address>{hotel.locationLine}</address>
              </li>
              {contactChannels.phones.map((phone) => (
                <li key={phone.tel}>
                  <PhoneIcon />
                  <a href={`tel:${phone.tel}`}>{phone.display}</a>
                </li>
              ))}
              {publicEmail ? (
                <li>
                  <MailIcon />
                  <a href={`mailto:${publicEmail}`}>{publicEmail}</a>
                </li>
              ) : null}
            </ul>
            <ul className="footer-social" aria-label="Social and messaging">
              {social.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" aria-label={`${item.label} (opens in a new tab)`}>
                    {item.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col" role="group" aria-labelledby="footer-stay">
            <h2 id="footer-stay">Plan your stay</h2>
            <p>A warm welcome awaits you along the Annapurna Circuit.</p>
            <Link className="footer-cta" href={inquiryPath}>
              {inquiryLabel}
            </Link>
            <Link className="footer-faq" href="/faq">
              Frequently asked questions
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © <CopyrightYear /> {hotel.name}. Reservations are confirmed directly by management.
          </p>
          <p className="footer-photo-note">{photoNote}</p>
          <p className="footer-closing">With warmth from the Himalayas.</p>
          <p className="footer-credit">
            {siteCredit.prefix}{" "}
            <a href={siteCredit.href} target="_blank" rel="noopener noreferrer">
              {siteCredit.name}
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
