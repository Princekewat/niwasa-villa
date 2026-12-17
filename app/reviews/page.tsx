"use client";

import ReviewsPanel from "@/components/ReviewsPanel";
import { useLanguage } from "@/lib/language";

export default function ReviewsPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="page-banner reviews-banner">
        <div>
          <p>{t("GUEST STORIES")}</p>
          <h1>{t("Reviews")}</h1>
          <span>{t("Home / Reviews")}</span>
        </div>
      </section>

      <section className="reviews-section">
        <div className="reviews-intro">
          <p className="gold-text">{t("A STAY TO REMEMBER")}</p>
          <h2>{t("Every stay has a story")}</h2>
          <p>
            {t("Read what our guests have shared, or leave a review about your own time at Niwasa Villa.")}
          </p>
        </div>
        <ReviewsPanel />
      </section>
    </>
  );
}
