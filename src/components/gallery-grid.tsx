"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { galleryCategories, type GalleryCategory, type GalleryItem } from "@/content/site";
import { PlaceholderImage } from "@/components/placeholder-image";

type Filter = GalleryCategory | "All";

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [category, setCategory] = useState<Filter>("All");
  const [activeId, setActiveId] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const visibleRef = useRef<GalleryItem[]>([]);
  const indexRef = useRef(-1);
  const titleId = useId();

  const visible = useMemo(
    () => (category === "All" ? items : items.filter((item) => item.category === category)),
    [category, items],
  );
  const activeIndex = visible.findIndex((item) => item.id === activeId);
  const active = activeIndex >= 0 ? visible[activeIndex] : null;
  const lightboxOpen = Boolean(active);
  visibleRef.current = visible;
  indexRef.current = activeIndex;

  useEffect(() => {
    if (!lightboxOpen) {
      return;
    }

    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      const current = visibleRef.current;
      const index = indexRef.current;
      if (event.key === "Escape") {
        setActiveId(null);
      }
      if (!current.length || index < 0) {
        return;
      }
      if (event.key === "ArrowRight") {
        setActiveId(current[(index + 1) % current.length].id);
      }
      if (event.key === "ArrowLeft") {
        setActiveId(current[(index - 1 + current.length) % current.length].id);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen]);

  function chooseCategory(next: Filter) {
    setCategory(next);
    setActiveId(null);
  }

  function step(direction: 1 | -1) {
    if (!visible.length || activeIndex < 0) {
      return;
    }
    const next = visible[(activeIndex + direction + visible.length) % visible.length];
    setActiveId(next.id);
  }

  return (
    <div>
      <div className="gallery-filters" role="toolbar" aria-label="Gallery categories">
        <button type="button" aria-pressed={category === "All"} onClick={() => chooseCategory("All")}>
          All
        </button>
        {galleryCategories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => chooseCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {visible.map((item) => (
          <button
            key={item.id}
            type="button"
            className="gallery-tile"
            aria-label={`Open ${item.category} image`}
            onClick={() => setActiveId(item.id)}
          >
            <span aria-hidden="true">
              {item.src ? (
                // Real photographs are added through the content file. None are shipped yet.
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.src} alt="" />
              ) : (
                <PlaceholderImage label={item.label} />
              )}
            </span>
            <span>{item.category}</span>
          </button>
        ))}
      </div>

      {active ? (
        <div className="lightbox" role="presentation" onClick={() => setActiveId(null)}>
          <div
            className="lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onClick={(event) => event.stopPropagation()}
          >
            <p id={titleId}>{active.category}</p>
            {active.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={active.src} alt={active.alt} />
            ) : (
              <PlaceholderImage label={active.label} className="lightbox-art" />
            )}
            <p className="lightbox-caption">{active.alt}</p>
            <div className="lightbox-controls">
              <button type="button" onClick={() => step(-1)}>
                Previous
              </button>
              <button type="button" onClick={() => step(1)}>
                Next
              </button>
              <button ref={closeRef} type="button" onClick={() => setActiveId(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
