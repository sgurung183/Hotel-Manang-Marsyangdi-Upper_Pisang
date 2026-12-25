"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { googleReviews, guestReviews, type GuestReview } from "@/content/reviews";

const LONG_REVIEW = 220;

function Stars({ count }: { count: number }) {
  return (
    <span className="review-stars" role="img" aria-label={`${count} out of 5 stars`}>
      {"★".repeat(count)}
      <span aria-hidden="true">{"★".repeat(5 - count)}</span>
    </span>
  );
}

function ReviewCard({ review, id }: { review: GuestReview; id: string }) {
  const [open, setOpen] = useState(false);
  const isLong = review.text.length > LONG_REVIEW;
  return (
    <figure className="review-card">
      <Stars count={review.stars} />
      <blockquote id={id} className={isLong && !open ? "is-clamped" : undefined}>
        {review.text.split("\n").map((line) => (
          <p key={line}>{line}</p>
        ))}
      </blockquote>
      {isLong ? (
        <button type="button" className="review-more" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {open ? "Show less" : "Read more"}
        </button>
      ) : null}
      <figcaption>
        <strong>{review.name}</strong>
        <span>Google review · {review.posted}</span>
      </figcaption>
    </figure>
  );
}

export function GuestReviews() {
  const rowRef = useRef<HTMLUListElement>(null);
  const count = guestReviews.length;
  const initialIndex = count > 2 ? 1 : 0;
  const [active, setActive] = useState(initialIndex);

  useLayoutEffect(() => {
    const row = rowRef.current;
    const card = row?.children[initialIndex] as HTMLElement | undefined;
    if (row && card) {
      row.scrollLeft = card.offsetLeft + card.offsetWidth / 2 - row.clientWidth / 2;
    }
  }, [initialIndex]);

  // Track which card is closest to the centre of the row.
  const onScroll = () => {
    const row = rowRef.current;
    if (!row) return;
    const centre = row.scrollLeft + row.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    Array.from(row.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const dist = Math.abs(el.offsetLeft + el.offsetWidth / 2 - centre);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setActive(best);
  };

  const goTo = (index: number) => {
    const row = rowRef.current;
    const clamped = Math.max(0, Math.min(count - 1, index));
    const el = row?.children[clamped] as HTMLElement | undefined;
    if (!row || !el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({ left: el.offsetLeft + el.offsetWidth / 2 - row.clientWidth / 2, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section className="reviews section" id="guest-stories" aria-labelledby="reviews-title">
      <div className="reviews-heading">
        <p className="section-kicker">Guest stories</p>
        <h2 id="reviews-title">
          Words from <em>fellow trekkers.</em>
        </h2>
        <p className="reviews-summary">
          <strong>{googleReviews.rating}</strong> <Stars count={4} /> from {googleReviews.count} Google reviews
        </p>
      </div>

      <div className="reviews-stage">
        {active > 0 ? (
          <button type="button" className="reviews-arrow reviews-arrow-prev" onClick={() => goTo(active - 1)} aria-label="Previous review">
            ←
          </button>
        ) : null}
        {active < count - 1 ? (
          <button type="button" className="reviews-arrow reviews-arrow-next" onClick={() => goTo(active + 1)} aria-label="Next review">
            →
          </button>
        ) : null}
        <ul
          className="reviews-grid"
          ref={rowRef}
          onScroll={onScroll}
          tabIndex={0}
          aria-label="Guest reviews, swipe or use the arrows for more"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              goTo(active + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              goTo(active - 1);
            }
          }}
        >
          {guestReviews.map((review, i) => (
            <li key={`${review.name}-${i}`} className={i === active ? "is-active" : undefined}>
              <ReviewCard review={review} id={`review-text-${i}`} />
            </li>
          ))}
        </ul>
      </div>

      <div className="reviews-dots" role="group" aria-label="Choose a review">
        {guestReviews.map((review, i) => (
          <button
            key={`${review.name}-${i}`}
            type="button"
            className={i === active ? "is-active" : undefined}
            aria-label={`Review ${i + 1} of ${count}, ${review.name}`}
            aria-current={i === active ? "true" : undefined}
            onClick={() => goTo(i)}
          />
        ))}
      </div>

      <div className="reviews-footer">
        <a className="text-link" href={googleReviews.url} target="_blank" rel="noopener noreferrer">
          Read all reviews on Google<span className="visually-hidden"> (opens in a new tab)</span>
        </a>
        <small>
          Reviews are quoted exactly as written on Google, a selection of {googleReviews.count}. Ratings and dates as
          shown on Google in {googleReviews.checkedOn}.
        </small>
      </div>
    </section>
  );
}
