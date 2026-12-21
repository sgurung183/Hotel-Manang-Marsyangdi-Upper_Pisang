"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { hotel, inquiryLabel, inquiryPath, primaryNav } from "@/content/site";

export function SiteHeader({ variant }: { variant: "overlay" | "solid" }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className={`site-header ${variant === "solid" ? "is-solid" : "is-overlay"} ${
        scrolled || menuOpen ? "is-scrolled" : ""
      }`}>
      <Link className="brand" href="/" aria-label={`${hotel.name} home`} onClick={closeMenu}>
        <span className="brand-copy">
          <strong>{hotel.name}</strong>
          <small>{hotel.locationTagline}</small>
        </span>
      </Link>

      <button
        className="menu-button"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>

      <nav
        id="primary-navigation"
        className={`primary-nav ${menuOpen ? "is-open" : ""}`}
        aria-label="Primary navigation"
      >
        {primaryNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            onClick={closeMenu}
          >
            {item.label}
          </Link>
        ))}
        <Link
          className="nav-inquiry"
          href={inquiryPath}
          aria-current={pathname === "/contact" ? "page" : undefined}
          onClick={closeMenu}
        >
          {inquiryLabel}
        </Link>
      </nav>
    </header>
  );
}
