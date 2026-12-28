"use client";

import Image from "next/image";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { galleryCategories, type GalleryCategory, type GalleryItem } from "@/content/photos";

type Filter = GalleryCategory | "All Photos";

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [category, setCategory] = useState<Filter>("All Photos");
  const [activeId, setActiveId] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const visibleRef = useRef<GalleryItem[]>([]);
  const indexRef = useRef(-1);
  const titleId = useId();

  const visible = useMemo(
    () => (category === "All Photos" ? items : items.filter((item) => item.categories.includes(category))),
    [category, items],
  );
  const activeIndex = visible.findIndex((item) => item.id === activeId);
  const active = activeIndex >= 0 ? visible[activeIndex] : null;
  const lightboxOpen = Boolean(active);

  useEffect(() => {
    visibleRef.current = visible;
    indexRef.current = activeIndex;
  }, [visible, activeIndex]);

  useEffect(() => {
    if (!lightboxOpen) {
      return;
    }

    closeRef.current?.focus();
    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      const current = visibleRef.current;
      const index = indexRef.current;
      if (event.key === "Escape") {
        setActiveId(null);
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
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
      trigger?.focus();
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
        <button type="button" aria-pressed={category === "All Photos"} onClick={() => chooseCategory("All Photos")}>
          All Photos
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
            aria-label={`Open photo: ${item.caption}`}
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setActiveId(item.id);
            }}
          >
            <span aria-hidden="true">
              <Image
                src={item.src}
                alt=""
                width={item.width}
                height={item.height}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                style={item.position ? { objectPosition: item.position } : undefined}
              />
            </span>
            <span>{item.categories[0]}</span>
          </button>
        ))}
      </div>

      {active ? (
        <div className="lightbox" role="presentation" onClick={() => setActiveId(null)}>
          <div
            ref={dialogRef}
            className="lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onClick={(event) => event.stopPropagation()}
            onTouchStart={(event) => {
              swipeStart.current = event.touches[0].clientX;
            }}
            onTouchEnd={(event) => {
              const start = swipeStart.current;
              swipeStart.current = null;
              if (start === null) return;
              const dx = event.changedTouches[0].clientX - start;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            }}
          >
            <p id={titleId}>{active.caption}</p>
            <Image
              src={active.src}
              alt={active.alt}
              width={active.width}
              height={active.height}
              sizes="(max-width: 960px) 100vw, 960px"
            />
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
