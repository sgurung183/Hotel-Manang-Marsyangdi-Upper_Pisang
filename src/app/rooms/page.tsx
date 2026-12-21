import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { RoomCard } from "@/components/room-card";
import { rooms, seo } from "@/content/site";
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
        lede="Room types at Hotel Manang Marsyangdi will be listed here with photographs, beds, occupancy, bathrooms, facilities, and prices once the hotel confirms them."
        imageLabel="Room photograph placeholder"
        image={photos.cottagesAndGarden.src}
        imageAlt={photos.cottagesAndGarden.alt}
      />
      <section className="section page-section">
        <p className="pending-banner">
          Nothing on this page is a published rate or a confirmed room. Details stay blank until the hotel provides them.
        </p>
        <div className="card-stack">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
        <div className="room-gallery">
          <figure>
            <Image
              src={photos.cabinBedroom.src}
              alt={photos.cabinBedroom.alt}
              width={photos.cabinBedroom.width}
              height={photos.cabinBedroom.height}
              sizes="(max-width: 640px) 100vw, 36vw"
            />
            <figcaption>A cabin bedroom</figcaption>
          </figure>
          <figure>
            <Image
              src={photos.cottagesBeneathSlope.src}
              alt={photos.cottagesBeneathSlope.alt}
              width={photos.cottagesBeneathSlope.width}
              height={photos.cottagesBeneathSlope.height}
              sizes="(max-width: 640px) 100vw, 54vw"
            />
            <figcaption>The cottages below the hillside</figcaption>
          </figure>
        </div>
        <Link className="text-link" href="/contact">
          Inquire About a Stay <ArrowIcon />
        </Link>
      </section>
    </main>
  );
}
