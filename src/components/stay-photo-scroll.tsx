"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { photos } from "@/content/photos";

const slides = [photos.roomTwoBeds, photos.cottagesAndGarden, photos.cabinBedroom];

export function StayPhotoScroll() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  function move(direction: -1 | 1) {
    const element = track.current;
    if (!element) return;
    element.scrollBy({ left: direction * element.clientWidth, behavior: "smooth" });
  }

  function onScroll() {
    const element = track.current;
    if (!element) return;
    setIndex(Math.round(element.scrollLeft / element.clientWidth));
  }

  return (
    <div className="stay-photo-scroll">
      <div
        className="stay-photo-track"
        ref={track}
        onScroll={onScroll}
        role="region"
        aria-label="Rooms and cottages photographs"
        tabIndex={0}
      >
        {slides.map((photo) => (
          <div className="stay-photo-slide" key={photo.src}>
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 900px) 100vw, 60vw" className="photo" />
          </div>
        ))}
      </div>
      {index > 0 ? (
        <button type="button" className="stay-photo-prev" onClick={() => move(-1)} aria-label="Previous accommodation photo">
          ‹
        </button>
      ) : null}
      {index < slides.length - 1 ? (
        <button type="button" className="stay-photo-next" onClick={() => move(1)} aria-label="Next accommodation photo">
          ›
        </button>
      ) : null}
      <p className="stay-photo-count" aria-live="polite">
        Photo {index + 1} of {slides.length}
      </p>
    </div>
  );
}