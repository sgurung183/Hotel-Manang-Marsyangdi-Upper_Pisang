import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, MessengerIcon, PhoneIcon, PinIcon, ShowerIcon, WifiIcon } from "@/components/icons";
import { MobileContactBar } from "@/components/mobile-contact-bar";
import { GoogleMap } from "@/components/google-map";
import { GuestReviews } from "@/components/guest-reviews";
import { ScrollReveal } from "@/components/scroll-reveal";
import { StayPhotoScroll } from "@/components/stay-photo-scroll";
import { contactChannels, facebook, hotel, inquiryPath, seo, siteOrigin } from "@/content/site";
import { googleReviews } from "@/content/reviews";
import { photos } from "@/content/photos";

const shareImage = {
  src: "/images/garden-prayer-flags-1280.webp",
  width: 1280,
  height: 960,
  alt: photos.gardenPrayerFlags.alt,
};

export const metadata: Metadata = {
  title: { absolute: seo.home.title },
  description: seo.home.description,
  alternates: { canonical: "/" },
  twitter: { card: "summary_large_image", title: "Hotel Manang Marshyangdi", description: "Your Himalayan home in Upper Pisang, Manang, Nepal.", images: [shareImage.src] },
  openGraph: {
    title: "Hotel Manang Marshyangdi",
    description: "Your Himalayan home in Upper Pisang, Manang, Nepal.",
    type: "website",
    url: "/",
    images: [{ url: shareImage.src, width: shareImage.width, height: shareImage.height, alt: shareImage.alt }],
  },
};

const mainPhone = contactChannels.phones[0];
const directionsUrl = contactChannels.coordinates
  ? `https://www.google.com/maps/dir/?api=1&destination=${contactChannels.coordinates.latitude},${contactChannels.coordinates.longitude}`
  : null;

const facilities = [
  { label: "Telephone and internet", icon: <PhoneIcon /> },
  { label: "Wi-Fi", icon: <WifiIcon /> },
  { label: "Hot showers", icon: <ShowerIcon /> },
];

/** Only verified facts: no ratings, prices or amenities beyond what the owner confirmed. */
const lodgingJsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: hotel.name,
  description: seo.home.description,
  url: siteOrigin(),
  image: new URL(shareImage.src, siteOrigin()).toString(),
  telephone: contactChannels.phones.map((phone) => phone.tel),
  sameAs: [facebook.profileUrl],
  ...(directionsUrl && { hasMap: directionsUrl }),
  ...(contactChannels.coordinates && {
    geo: {
      "@type": "GeoCoordinates",
      latitude: contactChannels.coordinates.latitude,
      longitude: contactChannels.coordinates.longitude,
    },
  }),
  address: {
    "@type": "PostalAddress",
    addressLocality: hotel.village,
    addressRegion: hotel.district,
    addressCountry: "NP",
  },
};

export default function Home() {
  return (
    <main id="content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingJsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-art">
          <Image
            src={photos.gardenPrayerFlags.src}
            alt={photos.gardenPrayerFlags.alt}
            fill
            preload
            sizes="100vw"
            className="photo"
          />
        </div>

        <div className="hero-content">
          <p className="eyebrow">Annapurna Circuit · Upper Pisang</p>
          <h1 id="hero-title">
            Your Home in the <em>Himalayas.</em>
          </h1>
          <p className="hero-lead">
            Experience warm Himalayan hospitality in Upper Pisang, along the Annapurna Circuit.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={`tel:${mainPhone.tel}`}>
              <PhoneIcon /> Call the family
            </a>
            <a className="button button-outline" href={facebook.messengerUrl} target="_blank" rel="noopener noreferrer">
              <MessengerIcon /> Message on Messenger<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
          <Link className="hero-inquire" href={inquiryPath}>
            Or send an inquiry <ArrowIcon />
          </Link>
        </div>
      </section>

      <section className="intro section" aria-labelledby="intro-title">
        <div className="intro-lead">
          <p className="section-kicker">Welcome</p>
          <h2 id="intro-title">
            Rest well. <em>Walk further.</em>
          </h2>
          <p>
            Hotel Manang Marshyangdi is a family-run lodge in Upper Pisang, directly opposite Pisang School, on
            the Annapurna Circuit. Call or message the family to ask about a room.
          </p>
          <p className="intro-rating">
            <a href="#guest-stories">
              <strong>{googleReviews.rating}</strong> on Google from {googleReviews.count} reviews
            </a>
          </p>
        </div>
        <div className="facilities">
          <p className="section-kicker">Facilities</p>
          <ul>
            {facilities.map((item) => (
              <li key={item.label}>
                {item.icon}
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
          <small>Please ask the family to confirm what is available when you call.</small>
        </div>
      </section>

      <section className="stay section surface" id="stay">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Stay with us</p>
            <h2>
              Simple comforts, <em>mountain views.</em>
            </h2>
          </div>
          <Link className="text-link" href="/rooms">
            View accommodations <ArrowIcon />
          </Link>
        </div>

        <article className="feature-card">
          <StayPhotoScroll />
          <div className="feature-copy">
            <p className="card-label">Accommodation</p>
            <h3>Rooms &amp; guesthouse stays</h3>
            <p>
              Rooms and cottages in the garden below the peaks. For room types, availability and prices, please call
              or message the family and they will answer you directly.
            </p>
            <div className="feature-actions">
              <a className="button button-primary" href={`tel:${mainPhone.tel}`}>
                <PhoneIcon /> Call to ask about rooms
              </a>
              <Link className="text-link" href={inquiryPath}>
                Or send an inquiry <ArrowIcon />
              </Link>
            </div>
          </div>
        </article>
      </section>

      <GuestReviews />

      <section className="dining section" id="dining">
        <article className="feature-card dining-card">
          <div className="feature-copy">
            <p className="card-label">From our kitchen</p>
            <h3>Food for the trail</h3>
            <p>
              A warm dining room and a wood-fired hearth kitchen. Ask the family about meals when you call or
              message.
            </p>
            <Link className="text-link" href="/dining">
              Explore dining <ArrowIcon />
            </Link>
          </div>
          <div className="feature-art">
            <Image
              src={photos.diningWoodstove.src}
              alt={photos.diningWoodstove.alt}
              fill
              sizes="(max-width: 900px) 100vw, 60vw"
              className="photo"
            />
          </div>
        </article>
      </section>

      <section className="surroundings section surface" aria-labelledby="surroundings-title">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Surroundings</p>
            <h2 id="surroundings-title">
              Upper Pisang, <em>under the peaks.</em>
            </h2>
          </div>
        </div>
        <div className="surroundings-grid">
          <figure className="surroundings-main">
            <Image
              src={photos.goldenPeaks.src}
              alt={photos.goldenPeaks.alt}
              width={photos.goldenPeaks.width}
              height={photos.goldenPeaks.height}
              sizes="(max-width: 900px) 100vw, 60vw"
            />
          </figure>
          {([photos.chrysanthemums, photos.snowyGuesthouse] as const).map((photo) => (
            <figure key={photo.src}>
              <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 900px) 50vw, 35vw" />
            </figure>
          ))}
        </div>
        <div className="surroundings-footer">
          <div className="surroundings-gallery-link">
            <h3>Explore the <em>hotel in pictures.</em></h3>
            <Link className="text-link" href="/gallery">
              View the gallery <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="location section" id="location">
        <GoogleMap className="location-art" />
        <div className="location-copy">
          <p className="section-kicker">Find us</p>
          <h2>
            Upper Pisang, <em>Manang.</em>
          </h2>
          <p>{hotel.locationDescription}</p>
          <div className="landmark-note">
            <PinIcon />
            <p>
              <strong>{hotel.landmark.label}</strong>
              <span>{hotel.landmark.text}</span>
            </p>
          </div>
          {contactChannels.plusCode ? <p className="plus-code">Plus Code: {contactChannels.plusCode}</p> : null}
          <div className="location-actions">
            {directionsUrl ? (
              <a className="button button-primary" href={directionsUrl} target="_blank" rel="noopener noreferrer">
                <PinIcon /> Get directions<span className="visually-hidden"> (opens Google Maps in a new tab)</span>
              </a>
            ) : null}
            <Link className="text-link" href="/location">
              Plan your journey <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="inquiry" id="inquiry">
        <div>
          <p className="section-kicker">Plan your stay</p>
          <h2>
            We look forward <em>to welcoming you.</em>
          </h2>
        </div>
        <div className="inquiry-action">
          <p>Call or message the family directly. All reservations and prices are confirmed directly by management.</p>
          <div className="inquiry-buttons">
            {contactChannels.phones.map((phone) => (
              <a key={phone.tel} className="button button-primary on-dark" href={`tel:${phone.tel}`}>
                <PhoneIcon /> Call {phone.display}
              </a>
            ))}
            <a className="button button-outline on-dark" href={facebook.messengerUrl} target="_blank" rel="noopener noreferrer">
              <MessengerIcon /> Message on Messenger<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
          <Link className="inquiry-alt" href={inquiryPath}>
            Or send an inquiry online
          </Link>
        </div>
      </section>

      <ScrollReveal />
      <MobileContactBar phoneTel={mainPhone.tel} messengerUrl={facebook.messengerUrl} />
    </main>
  );
}
