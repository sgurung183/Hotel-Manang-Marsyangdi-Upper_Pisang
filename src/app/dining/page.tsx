import type { Metadata } from "next";
import Image from "next/image";
import { DiningHighlight } from "@/components/dining-highlight";
import { PageHero } from "@/components/page-hero";
import { diningTopics, seo } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(seo.dining.title, seo.dining.description, "/dining");

export default function DiningPage() {
  return (
    <main id="content">
      <PageHero
        kicker="From our kitchen"
        title="Restaurant and dining"
        lede="Hotel Manang Marsyangdi will share its dining room, Nepali meals, breakfast, and drinks here. The menu itself has not been confirmed yet."
        imageLabel="Dining photograph placeholder"
        image="/images/dining-floral-textiles.webp"
        imageAlt="Window tables with floral place mats in the dining room"
      />
      <section className="section page-section">
        <div className="topic-grid">
          {diningTopics.map((topic) => (
            <DiningHighlight key={topic.title} title={topic.title} text={topic.text} />
          ))}
        </div>
        <div className="wide-placeholder placeholder-frame">
          <Image
            src="/images/dining-room-copperware.webp"
            alt="Dining room with copperware, cushioned benches and mountain views"
            fill
            sizes="100vw"
            className="photo"
          />
        </div>
      </section>
    </main>
  );
}
