"use client";

import { useLanguage } from "@/lib/language";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="page-banner about-banner">
        <div>
          <p>{t("DISCOVER OUR STORY")}</p>
          <h1>{t("About Niwasa Villa")}</h1>
          <span>{t("Home / About")}</span>
        </div>
      </section>
      <section className="section about-intro-section">
        <div className="section-title about-intro-title">
          <p>{t("THE NIWASA EXPERIENCE")}</p>
          <h2>{t("A Refined Retreat, Rooted in Nature")}</h2>
        </div>
        <p className="about-copy">
          {t("Every stay at Niwasa Villa brings together thoughtfully appointed rooms, attentive hospitality, and the calm of a natural setting, creating a welcoming retreat for family holidays, meaningful celebrations, and restorative escapes.")}
        </p>
      </section>
    </>
  );
}