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
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollBy({ left: direction * element.clientWidth, behavior: reducedMotion ? "auto" : "smooth" });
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
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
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
      <div className="stay-photo-dots" aria-hidden="true">
        {slides.map((photo, i) => (
          <span key={photo.src} className={i === index ? "is-active" : undefined} />
        ))}
      </div>
      <p className="stay-photo-count" aria-live="polite">
        Photo {index + 1} of {slides.length}
      </p>
    </div>
  );
}
