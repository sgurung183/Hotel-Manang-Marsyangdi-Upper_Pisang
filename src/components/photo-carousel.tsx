"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { PhotoSlide } from "@/content/photos";

const INTERVAL_MS = 5000;

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

/** Auto-advancing slideshow with arrows, dots and a pause button. Autoplay is off for reduced-motion users. */
export function PhotoCarousel({ slides, label }: { slides: PhotoSlide[]; label: string }) {
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );

  const count = slides.length;
  const playing = !userPaused && !reducedMotion && !hovering && !focusWithin;
  const go = (next: number) => setIndex((next + count) % count);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % count), INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [playing, index, count]);

  const slide = slides[index];
  const upcoming = slides[(index + 1) % count];
  const touchStart = useRef<number | null>(null);

  return (
    <section
      className="carousel"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocusWithin(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") go(index - 1);
        if (event.key === "ArrowRight") go(index + 1);
      }}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const delta = event.changedTouches[0].clientX - touchStart.current;
        if (Math.abs(delta) > 50) go(index + (delta < 0 ? 1 : -1));
        touchStart.current = null;
      }}
    >
      <div className="carousel-stage" aria-live={playing ? "off" : "polite"}>
        <div
          key={slide.src}
          className="carousel-slide"
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${count}: ${slide.caption}`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="photo"
            style={slide.position ? { objectPosition: slide.position } : undefined}
          />
        </div>
        {/* Preload the next photo so the change is instant, without loading the whole set up front. */}
        <div className="carousel-preload" aria-hidden="true">
          <Image src={upcoming.src} alt="" fill sizes="(max-width: 1280px) 100vw, 1280px" />
        </div>

        <button type="button" className="carousel-arrow carousel-prev" onClick={() => go(index - 1)} aria-label="Previous photo">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M12 4 6 10l6 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>
        <button type="button" className="carousel-arrow carousel-next" onClick={() => go(index + 1)} aria-label="Next photo">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="m8 4 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>
      </div>

      <div className="carousel-bar">
        <p className="carousel-caption">{slide.caption}</p>
        <div className="carousel-controls">
          <ul className="carousel-dots">
            {slides.map((item, position) => (
              <li key={item.src}>
                <button
                  type="button"
                  onClick={() => go(position)}
                  aria-label={`Show photo ${position + 1} of ${count}: ${item.caption}`}
                  aria-current={position === index ? "true" : undefined}
                />
              </li>
            ))}
          </ul>
          {reducedMotion ? null : (
            <button
              type="button"
              className="carousel-toggle"
              onClick={() => setUserPaused((paused) => !paused)}
              aria-pressed={userPaused}
              aria-label={userPaused ? "Resume automatic slideshow" : "Pause automatic slideshow"}
            >
              {userPaused ? "Play" : "Pause"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
