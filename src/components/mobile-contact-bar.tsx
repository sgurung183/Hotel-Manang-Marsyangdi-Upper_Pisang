"use client";

import { useEffect, useState } from "react";
import { MessengerIcon, PhoneIcon } from "@/components/icons";

/** Phone-only sticky bar: call or message the family from anywhere on the page.
 * Appears once the hero is scrolled past and hides while the closing contact section is on screen. */
export function MobileContactBar({ phoneTel, messengerUrl }: { phoneTel: string; messengerUrl: string }) {
  const [pastHero, setPastHero] = useState(false);
  const [atClosing, setAtClosing] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const target = document.getElementById("inquiry");
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setAtClosing(entry.isIntersecting));
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const visible = pastHero && !atClosing;

  return (
    <div className={`mobile-contact-bar${visible ? " is-visible" : ""}`} aria-hidden={visible ? undefined : true}>
      <a href={`tel:${phoneTel}`} tabIndex={visible ? undefined : -1} className="mobile-contact-call">
        <PhoneIcon /> Call the family
      </a>
      <a href={messengerUrl} target="_blank" rel="noopener noreferrer" tabIndex={visible ? undefined : -1} className="mobile-contact-messenger">
        <MessengerIcon /> Messenger<span className="visually-hidden"> (opens in a new tab)</span>
      </a>
    </div>
  );
}