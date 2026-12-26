import { memo, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Star, CheckCircle2, Send } from "lucide-react";
import { API_BASE_URL, FEEDBACK_PAGES } from "./feedbackData";
import "./feedback.css";

const StarRating = memo(function StarRating({ value, onChange }) {
  const [hover, setHover] = useState(0);
  const active = hover || value;

  return (
    <div className="fb-rating-box" role="radiogroup" aria-label="Rate your experience">
      <div className="fb-rating-header">
        <span className="fb-rating-title">Rate your experience</span>
        <span className="fb-rating-score">{value}/5</span>
      </div>

      <div className="fb-stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} out of 5 stars`}
            className={`fb-star ${star <= active ? "is-active" : ""}`}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            onFocus={() => setHover(star)}
            onBlur={() => setHover(0)}
            onClick={() => onChange(star)}
          >
            <Star size={28} strokeWidth={1.8} />
          </button>
        ))}
      </div>
    </div>
  );
});

function PageSelect({ id, name, label }) {
  return (
    <div className="fb-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} name={name} defaultValue="">
        <option value="">Select a page</option>
        {FEEDBACK_PAGES.map((page) => (
          <option key={page} value={page}>
            {page}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function Feedback() {
  const pageRef = useRef(null);
  const [rating, setRating] = useState(0);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState("");

  // After a successful submit, go back to the top of the feedback page
  useEffect(() => {
    if (status === "success") {
      pageRef.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [status]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (rating < 1) {
      setStatus("error");
      setErrorMsg("Please select a star rating from 1 to 5.");
      return;
    }

    // Inputs are read only now, so typing causes no React re-renders
    const fields = Object.fromEntries(new FormData(e.currentTarget));

    setStatus("submitting");
    try {
      const res = await fetch(`${API_BASE_URL}/api/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, rating }),
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload.message || "Could not submit feedback.");
      }

      setRating(0);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Network error while saving feedback.");
    }
  };

  return (
    <main className="fb-page" ref={pageRef}>
      <section className="fb-hero">
        <span className="fb-eyebrow">FEEDBACK</span>
        <h1>
          Share Your Thoughts<span>.</span>
        </h1>
        <p>Quick MERN-backed review — name and designation are optional.</p>
      </section>

      <section className="fb-card">
        {status === "success" ? (
          <div className="fb-success" role="status">
            <CheckCircle2 size={36} />
            <h2>Thanks for the feedback.</h2>
            <p>Your response has been saved.</p>
            <div className="fb-success-actions">
              <button type="button" className="fb-submit" onClick={() => setStatus("idle")}>
                Submit Another
              </button>
              <Link to="/" className="fb-ghost-link">
                Back to Portfolio
              </Link>
            </div>
          </div>
        ) : (
          <form className="fb-form" onSubmit={handleSubmit} noValidate>
            <div className="fb-row">
              <div className="fb-field">
                <label htmlFor="fb-name">
                  Name <span>(Optional)</span>
                </label>
                <input id="fb-name" name="name" type="text" maxLength={80} placeholder="Your name" />
              </div>

              <div className="fb-field">
                <label htmlFor="fb-designation">
                  Designation <span>(Optional)</span>
                </label>
                <input
                  id="fb-designation"
                  name="designation"
                  type="text"
                  maxLength={100}
                  placeholder="e.g. Recruiter, SDE, Student"
                />
              </div>
            </div>

            <StarRating value={rating} onChange={setRating} />

            <div className="fb-split-group">
              <PageSelect id="fb-best-page" name="bestPage" label="Which page was best?" />
              <div className="fb-field">
                <label htmlFor="fb-best-why">Why?</label>
                <input
                  id="fb-best-why"
                  name="bestPageReason"
                  type="text"
                  maxLength={600}
                  placeholder="Animations, layout, projects..."
                />
              </div>
            </div>

            <div className="fb-split-group">
              <PageSelect id="fb-improve-page" name="improvePage" label="Which page needs improvement?" />
              <div className="fb-field">
                <label htmlFor="fb-improve-what">What should improve?</label>
                <input
                  id="fb-improve-what"
                  name="improveDetails"
                  type="text"
                  maxLength={600}
                  placeholder="Copy, spacing, mobile UX..."
                />
              </div>
            </div>

            <div className="fb-field">
              <label htmlFor="fb-general">General feedback</label>
              <textarea
                id="fb-general"
                name="generalFeedback"
                rows={4}
                maxLength={1500}
                placeholder="Any overall notes or suggestions..."
              />
            </div>

            {status === "error" && (
              <p className="fb-error" role="alert">
                {errorMsg}
              </p>
            )}

            <button type="submit" className="fb-submit" disabled={status === "submitting"}>
              <span>{status === "submitting" ? "Saving..." : "Submit Feedback"}</span>
              <Send size={16} />
            </button>
          </form>
        )}
      </section>
    </main>
  );
}