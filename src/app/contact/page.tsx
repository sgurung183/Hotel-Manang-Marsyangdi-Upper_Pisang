import type { Metadata } from "next";
import Link from "next/link";
import { ContactSection } from "@/components/contact-section";
import { PageHero } from "@/components/page-hero";
import { photos } from "@/content/photos";
import { contactChannels, seo } from "@/content/site";
import { getChannels } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(seo.contact.title, seo.contact.description, "/contact");

export default function ContactPage() {
  return (
    <main id="content">
      <PageHero
        kicker="Plan your stay"
        title="Contact the hotel"
        lede="Call or message the family directly to reserve. Reservations and prices are confirmed directly by management."
        photo={photos.lodgeGateway}
      />
      <ContactSection channels={getChannels()} phones={contactChannels.phones} />
      <p className="contact-more">
        <Link className="text-link" href="/location">
          See the location
        </Link>
        <Link className="text-link" href="/faq">
          Read trekker questions
        </Link>
      </p>
    </main>
  );
}
