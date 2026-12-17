"use client";

import { FormEvent, useEffect, useState } from "react";
import { useLanguage } from "@/lib/language";

type GuestReview = {
  id: string;
  name: string;
  rating: number;
  message: string;
  createdAt: string;
};

export default function ReviewsPanel() {
  const { language, t } = useLanguage();
  const [reviews, setReviews] = useState<GuestReview[]>([]);
  const [rating, setRating] = useState(5);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;

    fetch("/api/reviews")
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Unable to load reviews.");
        }
        return data as { reviews: GuestReview[] };
      })
      .then((data) => {
        if (active) setReviews(data.reviews);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load reviews."
          );
        }
      })
      .finally(() => {
        if (active) setLoadingReviews(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setSubmitting(true);
    setError("");
    setNotice("");

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          rating,
          message: formData.get("message"),
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to submit your review.");
      }

      const submittedReview = data.review as GuestReview;
      setReviews((current) => [submittedReview, ...current]);
      setNotice("Thank you! Your review has been shared.");
      setRating(5);
      form.reset();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to submit your review."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="reviews-layout">
      <section className="reviews-list" aria-labelledby="guest-reviews-title">
        <div className="reviews-heading">
          <div>
            <p className="form-kicker">{t("KIND WORDS")}</p>
            <h2 id="guest-reviews-title">{t("Guest experiences")}</h2>
          </div>
          <span className="reviews-count">
            {reviews.length} {t(reviews.length === 1 ? "review" : "reviews")}
          </span>
        </div>

        {loadingReviews && (
          <p className="reviews-message">{t("Loading reviews…")}</p>
        )}
        {!loadingReviews && error && (
          <p className="reviews-message reviews-error" role="alert">
            {t(error)}
          </p>
        )}
        {!loadingReviews && !error && reviews.length === 0 && (
          <div className="reviews-empty">
            <span aria-hidden="true">✦</span>
            <h3>{t("Be the first to share your stay")}</h3>
            <p>{t("Your experience can help future guests plan their visit.")}</p>
          </div>
        )}

        <div className="review-cards">
          {reviews.map((review) => (
            <article className="review-card" key={review.id}>
              <div className="review-card-top">
                <span
                  className="review-stars"
                  aria-label={`${review.rating} ${t("out of 5 stars")}`}
                >
                  {"★".repeat(review.rating)}
                  <span className="review-stars-empty">
                    {"★".repeat(5 - review.rating)}
                  </span>
                </span>
                <time dateTime={review.createdAt}>
                  {new Date(review.createdAt).toLocaleDateString(
                    language === "hi" ? "hi-IN" : "en-IN",
                    {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    }
                  )}
                </time>
              </div>
              <p className="review-message">{review.message}</p>
              <p className="review-author">{review.name}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="review-form-card" aria-labelledby="write-review-title">
        <p className="form-kicker">{t("YOUR STORY MATTERS")}</p>
        <h2 id="write-review-title">{t("Share your experience")}</h2>
        <p className="review-form-intro">
          {t("Stayed at Niwasa Villa? Tell other guests what you loved.")}
        </p>

        <form className="review-form" onSubmit={handleSubmit}>
          <div className="review-field">
            <label htmlFor="review-name">{t("Your name")}</label>
            <input
              id="review-name"
              name="name"
              type="text"
              minLength={2}
              maxLength={80}
              autoComplete="name"
              placeholder={t("Enter your name")}
              required
            />
          </div>

          <fieldset className="rating-field">
            <legend>{t("Your rating")}</legend>
            <div className="rating-options">
              {[1, 2, 3, 4, 5].map((value) => (
                <label className="rating-option" key={value}>
                  <input
                    type="radio"
                    name="rating"
                    value={value}
                    checked={rating === value}
                    onChange={() => setRating(value)}
                    aria-label={`${value} ${t(value === 1 ? "star" : "stars")}`}
                  />
                  <span aria-hidden="true">★</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="review-field">
            <label htmlFor="review-message">{t("Your review")}</label>
            <textarea
              id="review-message"
              name="message"
              minLength={10}
              maxLength={1200}
              rows={5}
              placeholder={t("What made your stay special?")}
              required
            />
          </div>

          {error && (
            <p className="review-feedback review-feedback-error" role="alert">
              {error}
            </p>
          )}
          {notice && (
            <p className="review-feedback" role="status">
              {t(notice)}
            </p>
          )}

          <button type="submit" disabled={submitting}>
            {submitting ? t("Submitting…") : t("Submit review")}
            <span aria-hidden="true">→</span>
          </button>
        </form>
      </section>
    </div>
  );
}
