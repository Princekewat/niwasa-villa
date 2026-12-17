"use client";

import { rooms } from "@/lib/site-data";
import BookingForm from "@/components/BookingForm";
import { useLanguage } from "@/lib/language";

export default function RoomsPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="page-banner rooms-banner">
        <div>
          <p>{t("COMFORT & LUXURY")}</p>
          <h1>{t("Our Rooms")}</h1>
          <span>{t("Home / Rooms")}</span>
        </div>
      </section>

      <section className="section">
        <div className="section-title">
          <p>{t("ACCOMMODATION")}</p>
          <h2>{t("Choose Your Perfect Stay")}</h2>
        </div>

        <div className="room-grid">
          {rooms.map((room) => (
            <div className="room-card" key={room.name}>
              <img src={room.image} alt={t(room.name)} />

              <div className="card-content">
                <h3>{t(room.name)}</h3>
                <p>{t(room.description)}</p>

                <a href="#booking" className="book-btn">
                  {t("Book Now")} →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section booking-section" id="booking">
        <div className="section-title booking-intro">
          <p>{t("RESERVE YOUR STAY")}</p>
          <h2>{t("Plan Your Stay at Niwasa Villa")}</h2>
          <p>
            {t("Share a few details about your visit, and our team will be in touch to help arrange a stay that suits you.")}
          </p>
        </div>

        <BookingForm />
      </section>
    </>
  );
}