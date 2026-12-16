"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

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
          <p>OUR BEAUTIFUL PROPERTY</p>
          <h1>Photo Gallery</h1>
          <span>Home / Gallery</span>
        </div>
      </section>

      <section className="section">
        <div className="section-title">
          <p>EXPLORE NIWASA VILLA</p>
          <h2>A Glimpse of Paradise</h2>
        </div>

        <div className="gallery-grid">
          {gallery.map((image, index) => (
            <div key={image} className="gallery-item">
              <img
                src={image}
                alt={`Niwasa Villa gallery ${index + 1}`}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}