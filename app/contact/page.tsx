"use client";

import { useEffect, useRef } from "react";
import ContactForm from "@/components/ContactForm";
import { siteData } from "@/lib/site-data";
import gsap from "gsap";
import { useLanguage } from "@/lib/language";

export default function ContactPage() {
  const bannerRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (!bannerRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.from(".contact-banner-content > *", {
        x: 110,
        opacity: 0,
        duration: 1,
        stagger: 0.85,
        ease: "power3.out",
      });
    }, bannerRef);

    return () => context.revert();
  }, []);

  return (
    <>
      <section className="page-banner contact-banner" ref={bannerRef}>
        <div className="contact-banner-content">
          <p>{t("GET IN TOUCH")}</p>
          <h1>{t("Let's Plan Your Stay")}</h1>
          <span>{t("Home / Contact")}</span>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-intro">
          <p className="gold-text">{t("GUEST ENQUIRIES")}</p>
          <h2>{t("We're here to make your visit memorable")}</h2>
          <p>
            {t("Share your travel plans or ask us anything about rooms, dining, celebrations and experiences at Niwasa Villa.")}
          </p>
        </div>

        <div className="contact-layout">
          <aside className="contact-details">
            <a
              className="contact-detail visit-us-link"
              href={siteData.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("Open Niwasa Villa location in Google Maps")}
            >
              <span className="contact-detail-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <div>
                <h3>{t("Visit Us")}</h3>
                <p>{siteData.address}</p>
                <span className="map-link-label">{t("Open in Google Maps")} <b>→</b></span>
              </div>
            </a>

            <div className="contact-detail">
              <span className="contact-detail-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M21 16.4v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 10.2 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.8 3.2 2 2 0 0 1 3.8 1h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L7.7 9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2.5Z" />
                </svg>
              </span>
              <div>
                <h3>{t("Call Our Team")}</h3>
                <a href={`tel:${siteData.phone.replace(/[^+\d]/g, "")}`}>
                  {siteData.phone}
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
                  <path d="m3.5 6 8.5 7 8.5-7" />
                </svg>
              </span>
              <div>
                <h3>{t("Email Us")}</h3>
                <a href={`mailto:${siteData.email}`}>{siteData.email}</a>
              </div>
            </div>

            <div className="contact-hours">
              <p>{t("Guest assistance")}</p>
              <strong>{t("Available 24 hours")}</strong>
            </div>
          </aside>

          <div className="contact-form-card">
            <p className="form-kicker">{t("SEND A MESSAGE")}</p>
            <h2>{t("How can we help?")}</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}