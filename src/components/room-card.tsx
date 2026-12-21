import Image from "next/image";
import Link from "next/link";
import type { RoomListing } from "@/content/site";
import { inquiryPath } from "@/content/site";
import { photos } from "@/content/photos";
import { ArrowIcon } from "@/components/icons";
import { Unconfirmed } from "@/components/placeholder-image";

export function RoomCard({ room }: { room: RoomListing }) {
  return (
    <article className="room-listing">
      <div className="room-listing-art placeholder-frame">
        <Image
          src={photos.roomTwoBeds.src}
          alt={photos.roomTwoBeds.alt}
          fill
          sizes="(max-width: 900px) 100vw, 50vw"
          className="photo"
        />
      </div>
      <div className="room-listing-copy">
        <p className="card-label">Accommodation</p>
        <h2>{room.name}</h2>
        <p>{room.summary}</p>
        <dl className="detail-list">
          <div>
            <dt>Beds</dt>
            <dd>
              <Unconfirmed value={room.beds} />
            </dd>
          </div>
          <div>
            <dt>Maximum occupancy</dt>
            <dd>
              <Unconfirmed value={room.occupancy} />
            </dd>
          </div>
          <div>
            <dt>Bathroom</dt>
            <dd>
              <Unconfirmed value={room.bathroom} />
            </dd>
          </div>
          <div>
            <dt>Facilities</dt>
            <dd>
              {room.facilities && room.facilities.length > 0 ? (
                room.facilities.join(", ")
              ) : (
                <Unconfirmed value={null} />
              )}
            </dd>
          </div>
          <div>
            <dt>Price</dt>
            <dd>
              <Unconfirmed value={room.price} />
            </dd>
          </div>
          <div>
            <dt>Additional information</dt>
            <dd>
              <Unconfirmed value={room.notes} />
            </dd>
          </div>
        </dl>
        <Link className="text-link" href={inquiryPath}>
          Inquire About This Room <ArrowIcon />
        </Link>
      </div>
    </article>
  );
}
