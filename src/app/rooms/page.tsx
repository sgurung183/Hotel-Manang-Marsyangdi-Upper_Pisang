import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { inquiryLabel, inquiryPath, seo } from "@/content/site";
import Image from "next/image";
import { ArrowIcon } from "@/components/icons";
import { photos } from "@/content/photos";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(seo.rooms.title, seo.rooms.description, "/rooms");

export default function RoomsPage() {
  return (
    <main id="content">
      <PageHero
        kicker="Stay with us"
        title="Rooms and accommodation"
        lede="Take a look inside our wooden guest rooms and around the cottages. For room details, rates and availability for your dates, send us an inquiry."
        photo={photos.cottagesAndGarden}
      >
        <div className="page-hero-actions">
          <Link className="button button-primary" href={inquiryPath}>
            {inquiryLabel} <ArrowIcon />
          </Link>
        </div>
      </PageHero>
      <section className="section page-section" aria-labelledby="room-photos-title">
        <h2 id="room-photos-title">Inside the rooms and around the cottages</h2>
        <div className="room-gallery">
          {[photos.roomTwoBeds, photos.cabinBedroom, photos.cottagesBeneathSlope].map((photo) => (
            <figure key={photo.src}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 420px"
              />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
