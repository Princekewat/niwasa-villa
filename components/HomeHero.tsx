 "use client";

 import { useEffect, useRef, useState } from "react";
import Link from "next/link";
 import gsap from "gsap";
 import { useLanguage } from "@/lib/language";

const heroImages = [
  "/images/hero-villa.jpg",
  "/images/about-villa.jpg",
  "/images/rooms-banner.jpg",
  "/images/villa-interior.jpg",
  "/images/gallery-hotel.jpg",
  "/images/home-hero.jpg",
];

export default function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroImages.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!heroContentRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.from(
        [
          ".hero-kicker",
          ".hero-title-line-1",
          ".hero-title-line-2",
          ".hero-description",
          ".hero-content .book-btn",
        ],
        {
          x: 100,
          opacity: 0,
          duration: 0.85,
          stagger: 0.18,
          ease: "power3.out",
        },
      );
    }, heroContentRef);

    return () => context.revert();
  }, []);

  return (
    <section className="hero">
      <div className="hero-slides" aria-hidden="true">
        {heroImages.map((image, index) => (
          <div
            className={`hero-slide${index === activeIndex ? " is-active" : ""}`}
            key={image}
            style={{ backgroundImage: `url("${image}")` }}
          />
        ))}
      </div>
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-content" ref={heroContentRef}>
        <p className="hero-kicker">{t("WELCOME TO NIWASA VILLA")}</p>
        <h1>
          <span className="hero-title-line-1">{t("Experience")}</span>
          <br />
          <span className="hero-title-line-2">{t("Luxury & Tranquility")}</span>
        </h1>
        <p className="hero-description">
          {t("Escape to a world of comfort, nature and elegance at our beautiful villa.")}
        </p>
        <Link href="/rooms#booking" className="book-btn">
          {t("Book Your Stay")} →
        </Link>
      </div>
    </section>
  );
}
