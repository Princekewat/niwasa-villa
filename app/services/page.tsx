"use client";

import { useState } from "react";
import { services } from "@/lib/site-data";
import Link from "next/link";

const serviceDetails = [
  {
    icon: "✿",
    category: "A PAUSE FOR YOU",
    description: "Let the day's rush fall away with a little time for rest and self-care.",
  },
  {
    icon: "〰",
    category: "BY THE WATER",
    description: "Cool water, open skies, and an afternoon with nowhere else to be.",
  },
  {
    icon: "♨",
    category: "GATHER & SAVOUR",
    description: "Come together over a good meal and let the conversation linger.",
  },
  {
    icon: "♧",
    category: "A BREATH OF NATURE",
    description: "Step outside, take in the greenery, and follow a slower path.",
  },
  {
    icon: "◇",
    category: "MOMENTS TO MARK",
    description: "Bring your favourite people together for a celebration to remember.",
  },
  {
    icon: "☏",
    category: "ALWAYS WITH YOU",
    description: "From arrival to the little details, our team is here day and night.",
  },
];

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<number | null>(null);

  return (
    <>
      <section className="page-banner services-banner">
        <div>
          <p>SLOW DOWN. STAY AWHILE.</p>
          <h1>The Niwasa Experience</h1>
          <span>Home / Services</span>
        </div>
      </section>

      <section className="service-page-section">
        <div className="section-title">
          <p>MADE FOR YOUR MOMENTS</p>
          <h2>Make this stay your own</h2>
          <span className="service-section-subtitle">
            A little time for yourself, a long meal, or a celebration with everyone you love.
          </span>
        </div>

        <div className="service-page-grid">
          {services.map((service, index) => {
            const details = serviceDetails[index];
            const isSelected = selectedService === index;

            return (
              <article
                className={`service-page-card${isSelected ? " is-selected" : ""}`}
                key={service}
              >
                <button
                  type="button"
                  className="service-page-select"
                  aria-pressed={isSelected}
                  onClick={() =>
                    setSelectedService(isSelected ? null : index)
                  }
                >
                  <span className="service-page-card-top">
                    <span className="service-page-icon" aria-hidden="true">
                      {details.icon}
                    </span>
                    <span className="service-page-number">
                      0{index + 1}
                    </span>
                  </span>
                  <span className="service-page-category">
                    {details.category}
                  </span>
                  <span className="service-page-card-title">{service}</span>
                  <span className="service-page-description">
                    {details.description}
                  </span>
                </button>
                <Link
                  className="service-page-link"
                  href="/rooms#booking"
                  aria-label={`Book a stay to enjoy ${service}`}
                >
                  Plan your stay <span aria-hidden="true">→</span>
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="cta services-cta">
        <h2>Your next favourite memory starts here</h2>
        <p>Choose your dates, and let us help you plan the rest.</p>
        <Link href="/rooms#booking" className="book-btn">
          Book Your Stay
        </Link>
      </section>
    </>
  );
}