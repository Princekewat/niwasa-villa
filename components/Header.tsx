"use client";

import { useState } from "react";
import Link from "next/link";
import { navigation, siteData } from "@/lib/site-data";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      {/* Logo */}
      <Link href="/" className="logo">
        <span>✿</span>
        <div>
          {siteData.name}
          <small>Luxury Villa & Resort</small>
        </div>
      </Link>

      <button
        type="button"
        className={`menu-toggle${menuOpen ? " is-open" : ""}`}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

      {/* Navigation */}
      <nav
        id="primary-navigation"
        className={menuOpen ? "is-open" : ""}
        aria-label="Main navigation"
      >
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {item.name}
          </Link>
        ))}
        <Link
          href="/rooms#booking"
          className="mobile-book-btn"
          onClick={() => setMenuOpen(false)}
        >
          Book Your Stay →
        </Link>
      </nav>

      {/* Booking Button */}
      <Link href="/rooms#booking" className="book-btn">
        Book Now →
      </Link>
    </header>
  );
}