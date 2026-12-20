import type { Metadata } from "next";
import Link from "next/link";
import { InquiryForm } from "@/components/inquiry-form";
import { PageHero } from "@/components/page-hero";
import { Unconfirmed } from "@/components/placeholder-image";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { contactChannels, hotel, inquiryDisclaimer, seo } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(seo.contact.title, seo.contact.description, "/contact");

export default function ContactPage() {
  return (
    <main id="content">
      <PageHero
        kicker="Plan your stay"
        title="Contact the hotel"
        lede="Reach Hotel Manang Marsyangdi about a stay in Upper Pisang. An inquiry is a request, not a confirmed reservation."
        imageLabel="Village photograph placeholder"
        image="/images/prayer-flags-snowy-peaks.webp"
        imageAlt="Prayer flags and snow-capped peaks seen from the village"
      />
      <section className="section page-section contact-layout">
        <div>
          <h2>Contact details</h2>
          <dl className="detail-list" id="whatsapp">
            <div>
              <dt>WhatsApp</dt>
              <dd>
                {contactChannels.whatsappE164 ? (
                  <WhatsAppButton className="text-link">Message on WhatsApp</WhatsAppButton>
                ) : (
                  <Unconfirmed value={null} />
                )}
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                {contactChannels.phone ? (
                  <a href={`tel:${contactChannels.phone}`}>{contactChannels.phone}</a>
                ) : (
                  <Unconfirmed value={null} />
                )}
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                {contactChannels.email ? (
                  <a href={`mailto:${contactChannels.email}`}>{contactChannels.email}</a>
                ) : (
                  <Unconfirmed value={null} />
                )}
              </dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>
                {hotel.village}, {hotel.district}, {hotel.country}
              </dd>
            </div>
          </dl>
          <p>
            <Link className="text-link" href="/faq">
              Read trekker questions
            </Link>
          </p>
          <p className="inquiry-disclaimer">{inquiryDisclaimer}</p>
        </div>
        <InquiryForm />
      </section>
    </main>
  );
}
