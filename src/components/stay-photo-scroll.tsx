"use client";

import Image from "next/image";
import { useRef } from "react";
import { photos } from "@/content/photos";

const slides = [photos.roomTwoBeds, photos.cottagesAndGarden, photos.cabinBedroom];

export function StayPhotoScroll() {
  const track = useRef<HTMLDivElement>(null);

  function move(direction: -1 | 1) {
    const element = track.current;
    if (!element) return;
    element.scrollBy({ left: direction * element.clientWidth, behavior: "smooth" });
  }

  return (
    <div className="stay-photo-scroll">
      <div className="stay-photo-track" ref={track} role="region" aria-label="Rooms and cottages photographs" tabIndex={0}>
        {slides.map((photo) => (
          <div className="stay-photo-slide" key={photo.src}>
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 900px) 100vw, 60vw" className="photo" />
          </div>
        ))}
      </div>
      <button type="button" className="stay-photo-prev" onClick={() => move(-1)} aria-label="Previous accommodation photo">‹</button>
      <button type="button" className="stay-photo-next" onClick={() => move(1)} aria-label="Next accommodation photo">›</button>
    </div>
  );
}
