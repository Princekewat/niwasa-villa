"use client";

import { useState } from "react";
import Link from "next/link";
import { navigation, siteData } from "@/lib/site-data";
import { useLanguage } from "@/lib/language";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="header">
      {/* Logo */}
      <Link href="/" className="logo">
        <span>✿</span>
        <div>
          {siteData.name}
          <small>{t("Luxury Villa & Resort")}</small>
        </div>
      </Link>

      <label className="language-switcher">
        <span className="sr-only">{t("Choose language")}</span>
        <select
          aria-label={t("Choose language")}
          value={language}
          onChange={(event) => setLanguage(event.target.value as "en" | "hi")}
        >
          <option value="en">English</option>
          <option value="hi">हिन्दी</option>
        </select>
      </label>

      <button
        type="button"
        className={`menu-toggle${menuOpen ? " is-open" : ""}`}
        aria-label={menuOpen ? t("Close navigation menu") : t("Open navigation menu")}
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
        aria-label={t("Main navigation")}
      >
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {t(item.name)}
          </Link>
        ))}
        <Link
          href="/rooms#booking"
          className="mobile-book-btn"
          onClick={() => setMenuOpen(false)}
        >
          {t("Book Your Stay")} →
        </Link>
      </nav>

      {/* Booking Button */}
      <Link href="/rooms#booking" className="book-btn">
        {t("Book Now")} →
      </Link>
    </header>
  );
}