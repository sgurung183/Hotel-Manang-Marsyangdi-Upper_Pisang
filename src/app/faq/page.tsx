import type { Metadata } from "next";
import { FaqList } from "@/components/faq-list";
import { PageHero } from "@/components/page-hero";
import { faqs, seo } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(seo.faq.title, seo.faq.description, "/faq");

export default function FaqPage() {
  return (
    <main id="content">
      <PageHero
        kicker="Before you walk in"
        title="Questions from the trail"
        lede="These are questions trekkers often ask. An answer is shown only when Hotel Manang Marsyangdi has confirmed it."
        imageLabel="Trail photograph placeholder"
        image="/images/alpine-village-snowy-peaks.webp"
        imageAlt="A snow-capped peak above a colourful guesthouse and garden"
      />
      <section className="section page-section">
        <FaqList items={faqs} />
      </section>
    </main>
  );
}
