import { SiteHeader } from "@/components/site-header";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20.3l1.2-4.2A8.5 8.5 0 1 1 20.5 11.7Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.3 7.7c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.3.1.5-.1.7l-.5.6c-.2.2-.1.4.1.7.5.8 1.2 1.5 2 2 .3.2.5.2.7.1l.8-.9c.2-.2.4-.2.7-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.2-.6 1.5-.4.4-1 .6-1.7.5-.7-.1-1.6-.4-2.8-1.1a9.3 9.3 0 0 1-3.4-3.5c-.7-1.2-.8-2.2-.7-2.8.1-.3.3-.5.5-.7Z" fill="currentColor" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-art" role="img" aria-label="Mountain landscape image placeholder">
            <div className="hero-sun" />
            <div className="mountain mountain-back" />
            <div className="mountain mountain-mid" />
            <div className="mountain mountain-front" />
            <span className="image-placeholder">Property photograph placeholder</span>
          </div>

          <div className="hero-content">
            <p className="eyebrow">Annapurna Circuit · Upper Pisang</p>
            <h1 id="hero-title">Your Home<br />in the Himalayas.</h1>
            <p className="hero-lead">
              Experience the warmth of Himalayan hospitality at Hotel Manang Marsyangdi,
              in the beautiful village of Upper Pisang.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#stay">
                Explore our hotel <ArrowIcon />
              </a>
              <a className="button button-ghost" href="#inquiry">
                <WhatsAppIcon />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="hero-caption">
            <small>Upper Pisang · Manang · Nepal</small>
          </div>
        </section>

        <section className="intro section" id="about">
          <p className="section-kicker">A mountain welcome</p>
          <h2>Rest well.<br />Walk further.</h2>
          <div className="intro-copy">
            <p>
              Set in Upper Pisang, Hotel Manang Marsyangdi is imagined as a warm,
              family-operated base for trekkers exploring the Annapurna region.
            </p>
            <p>
              Here, authentic local hospitality, nourishing food, and a quiet place
              to recover after the trail come together.
            </p>
            <a className="text-link" href="#about">
              Discover our story <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="stay section" id="stay">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Stay with us</p>
              <h2>Simple comforts,<br />mountain views.</h2>
            </div>
            <a className="text-link" href="#stay">
              View accommodations <ArrowIcon />
            </a>
          </div>

          <article className="feature-card room-card">
            <div className="feature-art room-art" role="img" aria-label="Room photograph placeholder">
              <div className="room-window">
                <div className="room-mountain" />
              </div>
              <span className="image-placeholder">Room photograph placeholder</span>
            </div>
            <div className="feature-copy">
              <p className="card-label">Accommodation</p>
              <h3>Rooms &amp; guesthouse stays</h3>
              <p>Room types, bed arrangements, facilities, and pricing will appear here once confirmed.</p>
              <a className="text-link" href="#inquiry">
                Send an inquiry <ArrowIcon />
              </a>
            </div>
          </article>
        </section>

        <section className="dining section" id="dining">
          <article className="feature-card dining-card">
            <div className="feature-copy">
              <p className="card-label">From our kitchen</p>
              <h3>Food for the trail</h3>
              <p>
                A nourishing Himalayan table—traditional Nepali dishes, vegetarian
                choices, breakfast, tea, and coffee. Confirmed menu details coming soon.
              </p>
              <a className="text-link" href="#dining">
                Explore dining <ArrowIcon />
              </a>
            </div>
            <div className="feature-art dining-art" role="img" aria-label="Dining photograph placeholder">
              <div className="table-setting">
                <span />
                <span />
                <span />
              </div>
              <span className="image-placeholder">Dining photograph placeholder</span>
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
          <div className="location-art" role="img" aria-label="Map location placeholder">
            <div className="map-lines" />
            <div className="map-pin">
              <span />
            </div>
            <span className="image-placeholder">Map integration placeholder</span>
          </div>
          <div className="location-copy">
            <p className="section-kicker">Find us</p>
            <h2>Upper Pisang,<br />Manang.</h2>
            <p>
              In the Annapurna region of Nepal, along the legendary Annapurna Circuit.
              Exact directions and verified coordinates will be added soon.
            </p>
            <a className="text-link" href="#location">
              Plan your journey <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="inquiry" id="inquiry">
          <div>
            <p className="section-kicker">Plan your stay</p>
            <h2>We look forward<br />to welcoming you.</h2>
          </div>
          <div className="inquiry-action">
            <p>
              Send us a reservation inquiry. Availability must be confirmed by our team.
            </p>
            <a className="button button-primary" href="#inquiry">
              Make an inquiry <ArrowIcon />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand brand-footer" href="#">
          <span className="brand-mark" aria-hidden="true">H</span>
          <span className="brand-copy">
            <strong>Hotel Manang Marsyangdi</strong>
            <small>Upper Pisang · Manang · Nepal</small>
          </span>
        </a>
        <p>© Hotel Manang Marsyangdi</p>
        <a href="#inquiry">Reservations</a>
      </footer>

      <a
        className="floating-whatsapp"
        href="#inquiry"
        aria-label="Open WhatsApp contact"
      >
        <WhatsAppIcon />
      </a>
    </>
  );
}
