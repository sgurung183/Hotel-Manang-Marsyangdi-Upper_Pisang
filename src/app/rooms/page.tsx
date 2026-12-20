import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { RoomCard } from "@/components/room-card";
import { rooms, seo } from "@/content/site";
import { ArrowIcon } from "@/components/icons";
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
        image="/images/golden-peaks-stone-lodge.webp"
        imageAlt="Golden light on snow-capped peaks above the stone lodge"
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
        <Link className="text-link" href="/contact">
          Ask about a stay <ArrowIcon />
        </Link>
      </section>
    </main>
  );
}
