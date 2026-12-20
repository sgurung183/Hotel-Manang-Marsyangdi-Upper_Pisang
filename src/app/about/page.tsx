import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { seo } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(seo.about.title, seo.about.description, "/about");

export default function AboutPage() {
  return (
    <main id="content">
      <PageHero
        kicker="Our story"
        title="About Hotel Manang Marsyangdi"
        lede="A family-operated hotel in Upper Pisang, welcoming travelers on the Annapurna Circuit."
        imageLabel="Hotel photograph placeholder"
        image="/images/snowy-hillside-village.webp"
        imageAlt="Upper Pisang village and the hotel's colourful cabins under light snow"
      />
      <section className="section page-section about-grid">
        <article>
          <p className="section-kicker">The hotel</p>
          <h2>Family-operated hospitality</h2>
          <p>
            Hotel Manang Marsyangdi is run by a local family in Upper Pisang, Manang. A fuller introduction
            will be added when the family shares it.
          </p>
        </article>
        <article>
          <p className="section-kicker">History</p>
          <h2>To be told by the family</h2>
          <p className="unconfirmed">
            The hotel’s history is not published yet. Years, names, and stories will appear here only after
            the family provides them.
          </p>
        </article>
      </section>
    </main>
  );
}
