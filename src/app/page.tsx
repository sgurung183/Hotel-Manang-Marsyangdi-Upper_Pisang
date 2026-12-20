import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, WhatsAppIcon } from "@/components/icons";
import { GoogleMap } from "@/components/google-map";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { seo } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: seo.home.title },
  description: seo.home.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Hotel Manang Marsyangdi",
    description: "Your Himalayan home in Upper Pisang, Manang, Nepal.",
    type: "website",
  },
};

export default function Home() {
  return (
    <main id="content">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-art">
          <Image
            src="/images/golden-peaks-stone-lodge.webp"
            alt="Golden light on snow-capped peaks above the stone lodge"
            fill
            priority
            sizes="100vw"
            className="photo"
          />
        </div>

        <div className="hero-content">
          <p className="eyebrow">Annapurna Circuit · Upper Pisang</p>
          <h1 id="hero-title">
            Your Home
            <br />
            in the Himalayas.
          </h1>
          <p className="hero-lead">
            Experience the warmth of Himalayan hospitality at Hotel Manang Marsyangdi, in the beautiful
            village of Upper Pisang.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/rooms">
              Explore our hotel <ArrowIcon />
            </Link>
            <WhatsAppButton className="button button-ghost">
              <WhatsAppIcon />
              WhatsApp
            </WhatsAppButton>
          </div>
        </div>

        <div className="hero-caption">
          <small>Upper Pisang · Manang · Nepal</small>
        </div>
      </section>

      <section className="intro section" id="about">
        <p className="section-kicker">A mountain welcome</p>
        <h2>
          Rest well.
          <br />
          Walk further.
        </h2>
        <div className="intro-copy">
          <p>
            Set in Upper Pisang, Hotel Manang Marsyangdi is a family-operated base for trekkers exploring
            the Annapurna region.
          </p>
          <p>
            Here, authentic local hospitality, nourishing food, and a quiet place to recover after the trail
            come together.
          </p>
          <Link className="text-link" href="/about">
            Discover our story <ArrowIcon />
          </Link>
        </div>
      </section>

      <section className="stay section" id="stay">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Stay with us</p>
            <h2>
              Simple comforts,
              <br />
              mountain views.
            </h2>
          </div>
          <Link className="text-link" href="/rooms">
            View accommodations <ArrowIcon />
          </Link>
        </div>

        <article className="feature-card room-card">
          <div className="feature-art room-art">
            <Image
              src="/images/room-two-beds.webp"
              alt="Wood-panelled room with two beds and an attached bathroom"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className="photo"
            />
          </div>
          <div className="feature-copy">
            <p className="card-label">Accommodation</p>
            <h3>Rooms &amp; guesthouse stays</h3>
            <p>Room types, bed arrangements, facilities, and pricing will appear here once confirmed.</p>
            <Link className="text-link" href="/contact">
              Send an inquiry <ArrowIcon />
            </Link>
          </div>
        </article>
      </section>

      <section className="dining section" id="dining">
        <article className="feature-card dining-card">
          <div className="feature-copy">
            <p className="card-label">From our kitchen</p>
            <h3>Food for the trail</h3>
            <p>
              A nourishing Himalayan table—traditional Nepali dishes, vegetarian choices, breakfast, tea, and
              coffee. Confirmed menu details coming soon.
            </p>
            <Link className="text-link" href="/dining">
              Explore dining <ArrowIcon />
            </Link>
          </div>
          <div className="feature-art dining-art">
            <Image
              src="/images/dining-room-stove.webp"
              alt="Dining room with a central stove and windows facing the valley"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className="photo"
            />
          </div>
        </article>
      </section>

      <section className="experience section">
        <p className="section-kicker">The experience</p>
        <div className="experience-grid">
          <article>
            <span>01</span>
            <h3>Warmth after the trail</h3>
            <p>Settle in, share stories, and feel at home far from the rush.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Nourishing local food</h3>
            <p>Wholesome meals prepared for trekkers and hungry travelers.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Rooted in the valley</h3>
            <p>Family-operated hospitality in the heart of Upper Pisang.</p>
          </article>
        </div>
      </section>

      <section className="location section" id="location">
        <GoogleMap className="location-art" />
        <div className="location-copy">
          <p className="section-kicker">Find us</p>
          <h2>
            Upper Pisang,
            <br />
            Manang.
          </h2>
          <p>
            In the Annapurna region of Nepal, along the legendary Annapurna Circuit. Exact directions and
            verified coordinates will be added soon.
          </p>
          <Link className="text-link" href="/location">
            Plan your journey <ArrowIcon />
          </Link>
        </div>
      </section>

      <section className="inquiry" id="inquiry">
        <div>
          <p className="section-kicker">Plan your stay</p>
          <h2>
            We look forward
            <br />
            to welcoming you.
          </h2>
        </div>
        <div className="inquiry-action">
          <p>Send us a reservation inquiry. Availability must be confirmed by our team.</p>
          <Link className="button button-primary" href="/contact">
            Make an inquiry <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}
