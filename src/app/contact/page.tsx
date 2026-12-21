import type { Metadata } from "next";
import Link from "next/link";
import { ContactSection } from "@/components/contact-section";
import { PageHero } from "@/components/page-hero";
import { contactChannels, seo } from "@/content/site";
import { getChannels, getPublicEmail } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(seo.contact.title, seo.contact.description, "/contact");

export default function ContactPage() {
  return (
    <main id="content">
      <PageHero
        kicker="Plan your stay"
        title="Contact the hotel"
        lede="Send a reservation inquiry or reach the family directly. Reservations and prices are confirmed directly by management."
        imageLabel="Village photograph placeholder"
        image="/images/lodge-gateway.webp"
        imageAlt="The lodge's ornate carved wooden gateway with its welcome sign"
        imagePosition="center 30%"
      />
      <ContactSection channels={getChannels()} phones={contactChannels.phones} publicEmail={getPublicEmail()} />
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
