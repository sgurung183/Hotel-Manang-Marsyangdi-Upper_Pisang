"use client";

import { useEffect } from "react";

/** Elements that fade and rise gently as they scroll into view. Everything is visible without JavaScript:
 * the hidden starting state is only applied here, after hydration, and never to what is already on screen.
 * Skipped entirely for visitors who prefer reduced motion. */
const SELECTOR = "main > section:not(.hero) > *, .surroundings-grid figure";

export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    for (const el of targets) {
      if (el.getBoundingClientRect().top < window.innerHeight) continue;
      el.classList.add("reveal");
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      for (const el of targets) el.classList.remove("reveal", "is-revealed");
    };
  }, []);

  return null;
}