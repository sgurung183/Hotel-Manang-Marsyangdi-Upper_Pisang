"use client";

import { useState } from "react";

const navItems = [
  { label: "Stay", href: "#stay" },
  { label: "Dining", href: "#dining" },
  { label: "About", href: "#about" },
  { label: "Location", href: "#location" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#" aria-label="Hotel Manang Marsyangdi home">
        <span className="brand-mark" aria-hidden="true">
          H
        </span>
        <span className="brand-copy">
          <strong>Hotel Manang Marsyangdi</strong>
          <small>Upper Pisang · Manang · Nepal</small>
        </span>
      </a>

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
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <a className="nav-inquiry" href="#inquiry" onClick={() => setMenuOpen(false)}>
          Make an inquiry
        </a>
      </nav>
    </header>
  );
}
