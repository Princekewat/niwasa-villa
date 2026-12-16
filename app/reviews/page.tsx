import ReviewsPanel from "@/components/ReviewsPanel";

export default function ReviewsPage() {
  return (
    <>
      <section className="page-banner reviews-banner">
        <div>
          <p>GUEST STORIES</p>
          <h1>Reviews</h1>
          <span>Home / Reviews</span>
        </div>
      </section>

      <section className="reviews-section">
        <div className="reviews-intro">
          <p className="gold-text">A STAY TO REMEMBER</p>
          <h2>Every stay has a story</h2>
          <p>
            Read what our guests have shared, or leave a review about your own
            time at Niwasa Villa.
          </p>
        </div>
        <ReviewsPanel />
      </section>
    </>
  );
}
