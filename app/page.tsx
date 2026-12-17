"use client";

import Link from "next/link";
import { rooms, services } from "@/lib/site-data";
import HomeHero from "@/components/HomeHero";
import { useLanguage } from "@/lib/language";

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <HomeHero />

      <section className="section">
        <div className="section-title">
          <p>{t("OUR ACCOMMODATION")}</p>
          <h2>{t("Discover Our Rooms")}</h2>
        </div>

        <div className="room-grid">
          {rooms.slice(0, 3).map((room) => (
            <div className="room-card" key={room.name}>
              <img src={room.image} alt={t(room.name)} />

              <div className="card-content">
                <h3>{t(room.name)}</h3>
                <p>{t(room.description)}</p>

                <Link href="/rooms#booking">
                  {t("Book Now")} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section services-section">
        <div className="section-title">
          <p>{t("WHAT WE OFFER")}</p>
          <h2>{t("Our Services")}</h2>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <div className="service-card" key={service}>
              <span>✦</span>
              <h3>{t(service)}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>{t("Your Perfect Stay Awaits")}</h2>
        <p>{t("Relax, enjoy and create unforgettable memories.")}</p>
        <Link href="/rooms#booking" className="book-btn">
          {t("Reserve Your Room")} →
        </Link>
      </section>
    </>
  );
}