"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLanguage } from "@/lib/language";

const gallery = [
  "/images/gallery-one.jpg",
  "/images/gallery-hotel.jpg",
  "/images/gallery-two.jpg",
  "/images/gallery-three.jpg",
  "/images/gallery-four.jpg",
  "/images/gallery-five.jpg",
];

export default function GalleryPage() {
  const bannerRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (!bannerRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.from(".gallery-banner-content > *", {
        y: 80,
        opacity: 0,
        duration: 1.6,
        stagger: 1.6,
        ease: "power3.out",
      });
    }, bannerRef);

    return () => context.revert();
  }, []);

  return (
    <>
      <section className="page-banner gallery-banner" ref={bannerRef}>
        <div className="gallery-banner-content">
          <p>{t("OUR BEAUTIFUL PROPERTY")}</p>
          <h1>{t("Photo Gallery")}</h1>
          <span>{t("Home / Gallery")}</span>
        </div>
      </section>

      <section className="section">
        <div className="section-title">
          <p>{t("EXPLORE NIWASA VILLA")}</p>
          <h2>{t("A Glimpse of Paradise")}</h2>
        </div>

        <div className="gallery-grid">
          {gallery.map((image, index) => (
            <div key={image} className="gallery-item">
              <img
                src={image}
                alt={`${t("Niwasa Villa gallery")} ${index + 1}`}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}