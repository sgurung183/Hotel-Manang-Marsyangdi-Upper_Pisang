import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery-grid";
import { PageHero } from "@/components/page-hero";
import { galleryItems, photos } from "@/content/photos";
import { photoNote } from "@/content/photo-note";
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
        photo={photos.chrysanthemums}
      />
      <section className="section page-section">
        <GalleryGrid items={galleryItems} />
        <p className="photo-note">{photoNote}</p>
      </section>
    </main>
  );
}
