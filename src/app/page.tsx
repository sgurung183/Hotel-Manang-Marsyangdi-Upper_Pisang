import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, PhoneIcon, PinIcon, ShowerIcon, WifiIcon } from "@/components/icons";
import { GoogleMap } from "@/components/google-map";
import { contactChannels, facebook, hotel, inquiryLabel, seo, siteOrigin } from "@/content/site";
import { homePreview, photos } from "@/content/photos";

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
  openGraph: {
    title: "Hotel Manang Marsyangdi",
    description: "Your Himalayan home in Upper Pisang, Manang, Nepal.",
    type: "website",
    images: [{ url: shareImage.src, width: shareImage.width, height: shareImage.height, alt: shareImage.alt }],
  },
};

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
            priority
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
            <Link className="button button-primary" href="/contact">
              {inquiryLabel} <ArrowIcon />
            </Link>
            <Link className="button button-outline" href="/rooms">
              Explore the Hotel
            </Link>
          </div>
        </div>
      </section>

      <section className="intro section" aria-labelledby="intro-title">
        <div className="intro-lead">
          <p className="section-kicker">Welcome</p>
          <h2 id="intro-title">
            Rest well. <em>Walk further.</em>
          </h2>
          <p>
            Nestled in Upper Pisang, Hotel Manang Marsyangdi is a family-operated Himalayan lodge welcoming
            travelers along the Annapurna Circuit.
          </p>
        </div>
        <div className="facilities">
          <p className="section-kicker">Facilities reported on our signage</p>
          <ul>
            {facilities.map((item) => (
              <li key={item.label}>
                {item.icon}
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
          <small>Please confirm current availability when you contact the hotel.</small>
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
          <div className="feature-art">
            <Image
              src={photos.roomTwoBeds.src}
              alt={photos.roomTwoBeds.alt}
              fill
              sizes="(max-width: 900px) 100vw, 60vw"
              className="photo"
            />
          </div>
          <div className="feature-copy">
            <p className="card-label">Accommodation</p>
            <h3>Rooms &amp; guesthouse stays</h3>
            <p>Room types, bed arrangements, facilities, and pricing will appear here once confirmed.</p>
            <Link className="button button-primary" href="/contact">
              Inquire About a Room
            </Link>
          </div>
        </article>
        <div className="stay-gallery">
          <figure className="stay-gallery-wide">
            <Image
              src={photos.cottagesAndGarden.src}
              alt={photos.cottagesAndGarden.alt}
              width={photos.cottagesAndGarden.width}
              height={photos.cottagesAndGarden.height}
              sizes="(max-width: 900px) 100vw, 60vw"
            />
            <figcaption>The cottages and garden</figcaption>
          </figure>
          <figure className="stay-gallery-tall">
            <Image
              src={photos.cabinBedroom.src}
              alt={photos.cabinBedroom.alt}
              width={photos.cabinBedroom.width}
              height={photos.cabinBedroom.height}
              sizes="(max-width: 900px) 70vw, 30vw"
            />
            <figcaption>A cabin bedroom</figcaption>
          </figure>
        </div>
      </section>

      <section className="dining section" id="dining">
        <article className="feature-card dining-card">
          <div className="feature-copy">
            <p className="card-label">From our kitchen</p>
            <h3>Food for the trail</h3>
            <p>
              A warm dining room and a wood-fired hearth kitchen. The confirmed menu will be shared here once
              the hotel provides it.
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
        <div className="dining-supporting">
          {([photos.nepaliMeal, photos.platedMeal] as const).map((photo) => (
            <figure key={photo.src}>
              <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 900px) 50vw, 25vw" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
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
        <p className="surroundings-note">Seasonal views from the hotel. Conditions vary through the year.</p>
      </section>

      <section className="gallery-preview section" aria-labelledby="preview-title">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Gallery</p>
            <h2 id="preview-title">
              A look <em>around.</em>
            </h2>
          </div>
          <Link className="text-link" href="/gallery">
            View all photographs <ArrowIcon />
          </Link>
        </div>
        <ul className="preview-grid">
          {homePreview.map((key) => (
            <li key={key}>
              <Image src={photos[key].src} alt={photos[key].alt} width={photos[key].width} height={photos[key].height} sizes="(max-width: 900px) 50vw, 25vw" />
            </li>
          ))}
        </ul>
      </section>

      <section className="location section surface" id="location">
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
          <Link className="text-link" href="/location">
            Plan your journey <ArrowIcon />
          </Link>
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
          <Link className="button button-primary on-dark" href="/contact">
            {inquiryLabel} <ArrowIcon />
          </Link>
          <a className="inquiry-alt" href={facebook.messengerUrl} target="_blank" rel="noopener noreferrer">
            Or message us on Facebook Messenger
          </a>
        </div>
      </section>
    </main>
  );
}
