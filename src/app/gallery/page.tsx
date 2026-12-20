import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery-grid";
import { PageHero } from "@/components/page-hero";
import { galleryItems, seo } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(seo.gallery.title, seo.gallery.description, "/gallery");

export default function GalleryPage() {
  return (
    <main id="content">
      <PageHero
        kicker="Photographs"
        title="Gallery"
        lede="These frames mark where photographs of the hotel, rooms, restaurant, food, Upper Pisang, and the surrounding landscape will go. They are not pictures of the property."
        imageLabel="Gallery photograph placeholder"
        image="/images/prayer-flags-snowy-peaks.webp"
        imageAlt="Prayer flags and snow-capped peaks seen from the village"
      />
      <section className="section page-section">
        <GalleryGrid items={galleryItems} />
      </section>
    </main>
  );
}
