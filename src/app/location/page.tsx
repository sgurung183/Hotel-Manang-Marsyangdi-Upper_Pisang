import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { GoogleMap } from "@/components/google-map";
import { contactChannels, hotel, seo } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(seo.location.title, seo.location.description, "/location");

export default function LocationPage() {
  const coordinates = contactChannels.coordinates
    ? `${contactChannels.coordinates.latitude}, ${contactChannels.coordinates.longitude}`
    : null;

  return (
    <main id="content">
      <PageHero
        kicker="Find us"
        title="Upper Pisang, Manang"
        lede="Hotel Manang Marsyangdi is in Upper Pisang, in the Manang district of Nepal, on the Annapurna Circuit."
        imageLabel="Landscape photograph placeholder"
        image="/images/aerial-view-compound.webp"
        imageAlt="Aerial view of the hotel compound in Upper Pisang"
      />
      <section className="location-layout">
        <GoogleMap className="location-map" />
        <div className="location-details">
          <h2>Where the hotel is</h2>
          <dl className="detail-list">
            <div>
              <dt>Village</dt>
              <dd>{hotel.village}</dd>
            </div>
            <div>
              <dt>District</dt>
              <dd>{hotel.district}</dd>
            </div>
            <div>
              <dt>Country</dt>
              <dd>{hotel.country}</dd>
            </div>
            <div>
              <dt>Region</dt>
              <dd>{hotel.region}</dd>
            </div>
            <div>
              <dt>Coordinates</dt>
              <dd>{coordinates ?? <span className="unconfirmed">To be confirmed</span>}</dd>
            </div>
            <div>
              <dt>Directions</dt>
              <dd>
                <span className="unconfirmed">To be confirmed</span>
              </dd>
            </div>
            <div>
              <dt>Nearby landmarks</dt>
              <dd>
                <span className="unconfirmed">To be confirmed. Distances are not listed yet.</span>
              </dd>
            </div>
          </dl>
          <p>
            The map is a Google Maps search for the village and may not mark the exact building. Precise coordinates
            and directions will be added once the hotel confirms them.
          </p>
        </div>
      </section>
    </main>
  );
}
