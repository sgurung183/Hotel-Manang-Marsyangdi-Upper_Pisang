import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { GoogleMap } from "@/components/google-map";
import { PinIcon } from "@/components/icons";
import { contactChannels, hotel, seo } from "@/content/site";
import Image from "next/image";
import { photos } from "@/content/photos";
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
        lede={hotel.locationDescription}
        imageLabel="Landscape photograph placeholder"
        image="/images/aerial-view-compound.webp"
        imageAlt="Aerial view of the hotel compound in Upper Pisang"
      >
        <div className="landmark-note">
          <PinIcon />
          <p>
            <strong>{hotel.landmark.label}</strong>
            <span>{hotel.landmark.text}</span>
          </p>
        </div>
      </PageHero>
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
                {contactChannels.coordinates ? (
                  <>
                    <a
                      className="phone-link"
                      href={`https://www.google.com/maps/dir/?api=1&destination=${contactChannels.coordinates.latitude},${contactChannels.coordinates.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get directions in Google Maps
                    </a>
                    <span>Plus Code: {contactChannels.plusCode}</span>
                  </>
                ) : (
                  <span className="unconfirmed">To be confirmed</span>
                )}
              </dd>
            </div>
            <div>
              <dt>Nearby landmarks</dt>
              <dd>
                {contactChannels.landmark}{" "}
                <span className="unconfirmed">Distances are not listed yet.</span>
              </dd>
            </div>
          </dl>
          <p>
            The map pin was supplied by the hotel. Step-by-step trail directions and distances to landmarks have not
            been confirmed yet.
          </p>
        </div>
        <div className="arrival-gallery">
          <figure>
            <Image
              src={photos.lodgeGateway.src}
              alt={photos.lodgeGateway.alt}
              width={photos.lodgeGateway.width}
              height={photos.lodgeGateway.height}
              sizes="(max-width: 640px) 100vw, 36vw"
            />
            <figcaption>The entrance and hotel sign</figcaption>
          </figure>
          <figure>
            <Image
              src={photos.hillsideEntrance.src}
              alt={photos.hillsideEntrance.alt}
              width={photos.hillsideEntrance.width}
              height={photos.hillsideEntrance.height}
              sizes="(max-width: 640px) 100vw, 54vw"
            />
            <figcaption>The property from the hillside</figcaption>
          </figure>
        </div>
      </section>
    </main>
  );
}
