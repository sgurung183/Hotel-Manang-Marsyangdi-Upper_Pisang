import type { Metadata } from "next";
import { ArmchairIcon, FlameIcon, MountainIcon, UtensilsIcon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { PhotoCarousel } from "@/components/photo-carousel";
import { diningRoomSlides, foodSlides } from "@/content/photos";
import { seo } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(seo.dining.title, seo.dining.description, "/dining");

const highlights = [
  { label: "Wood-burning stove", icon: <FlameIcon /> },
  { label: "Home-cooked meals", icon: <UtensilsIcon /> },
  { label: "Mountain views", icon: <MountainIcon /> },
  { label: "Cozy dining room", icon: <ArmchairIcon /> },
];

export default function DiningPage() {
  return (
    <main id="content">
      <PageHero
        kicker="From our kitchen"
        title="Restaurant & Dining"
        lede={[
          "Enjoy hearty, home-cooked meals prepared over a wood-fired hearth in our traditional Himalayan dining room. Our wood-burning stove offers a warm retreat after a long day on the trail.",
          "Relax, share stories with fellow travelers, and take in the beautiful mountain views of Upper Pisang.",
        ]}
        imageLabel="Dining photograph placeholder"
        image="/images/dining-lodge-woodstove.webp"
        imageAlt="Rustic mountain dining room with a central stove and windows facing the valley"
        imagePosition="47% center"
        fitViewport
      >
        <ul className="dining-highlights">
          {highlights.map((item) => (
            <li key={item.label}>
              {item.icon}
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </PageHero>
      <section className="section page-section">
        <div className="dining-feature">
          <div className="dining-feature-copy">
            <p className="section-kicker">The traditional kitchen</p>
            <h2>
              Cooked over a <em>wood fire.</em>
            </h2>
            <p>
              In the hotel kitchen, meals are prepared in the traditional firewood style: pans and woks set over an
              open wood fire on a clay and stone hearth, just as the photographs show. It is slow, warming cooking in
              the way mountain households have always done it, served in a dining room with windows onto the valley.
            </p>
          </div>
          <PhotoCarousel slides={foodSlides} label="Photographs of the wood-fire kitchen and the food" />
        </div>

        <div className="dining-intro dining-room-heading">
          <p className="section-kicker">The dining room</p>
          <h2>
            Where you <em>sit down to eat.</em>
          </h2>
        </div>
        <PhotoCarousel slides={diningRoomSlides} label="Photographs of the dining room" />
      </section>
    </main>
  );
}
