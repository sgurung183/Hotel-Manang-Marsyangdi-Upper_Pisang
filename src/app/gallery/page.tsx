import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery-grid";
import { PageHero } from "@/components/page-hero";
import { galleryItems } from "@/content/photos";
import { seo } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(seo.gallery.title, seo.gallery.description, "/gallery");

export default function GalleryPage() {
  return (
    <main id="content">
      <PageHero
        kicker="Photographs"
        title="Gallery"
        lede="The hotel, its rooms and dining room, the food, and the mountains and village of Upper Pisang."
        imageLabel="Gallery photograph placeholder"
        image="/images/dining-room-copperware.webp"
        imageAlt="Dining room with copperware, cushioned benches and mountain views"
      />
      <section className="section page-section">
        <GalleryGrid items={galleryItems} />
      </section>
    </main>
  );
}
