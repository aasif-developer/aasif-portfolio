import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, CheckCircle2, Send } from "lucide-react";
import { API_BASE_URL, FEEDBACK_PAGES } from "./feedbackData";
import "./feedback.css";

const INITIAL_FORM = {
  name: "",
  designation: "",
  rating: 0,
  bestPage: "",
  bestPageReason: "",
  improvePage: "",
  improveDetails: "",
  generalFeedback: "",
};

function StarRating({ value, onChange }) {
  const [hover, setHover] = useState(0);
  const active = hover || value;

  return (
    <div className="fb-rating-box" role="radiogroup" aria-label="Rate your experience">
      <div className="fb-rating-header">
        <span className="fb-rating-title">Rate your experience</span>
        <span className="fb-rating-score">{value}/5</span>
      </div>

      <div className="fb-stars">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= active;
          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={value === star}
              aria-label={`${star} out of 5 stars`}
              className={`fb-star ${filled ? "is-active" : ""}`}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              onFocus={() => setHover(star)}
              onBlur={() => setHover(0)}
              onClick={() => onChange(star)}
            >
              <Star size={28} strokeWidth={1.8} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Feedback() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const updateField = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (form.rating < 1 || form.rating > 5) {
      setStatus("error");
      setErrorMsg("Please select a star rating from 1 to 5.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(`${API_BASE_URL}/api/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload.message || "Could not submit feedback.");
      }

      setStatus("success");
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Network error while saving feedback.");
    }
  };

  return (
    <main className="fb-page">
      <section className="fb-hero">
        <span className="fb-eyebrow">FEEDBACK</span>
        <h1>
          Share Your Thoughts<span>.</span>
        </h1>
        <p>
          Quick MERN-backed review — name and designation are optional.
        </p>
      </section>

      <section className="fb-card">
        {status === "success" ? (
          <div className="fb-success">
            <CheckCircle2 size={36} />
            <h2>Thanks for the feedback.</h2>
            <p>Your response has been saved to MongoDB.</p>
            <div className="fb-success-actions">
              <button
                type="button"
                className="fb-submit"
                onClick={() => setStatus("idle")}
              >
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
                <input
                  id="fb-name"
                  type="text"
                  maxLength={80}
                  placeholder="Your name"
                  value={form.name}
                  onChange={updateField("name")}
                />
              </div>

              <div className="fb-field">
                <label htmlFor="fb-designation">
                  Designation <span>(Optional)</span>
                </label>
                <input
                  id="fb-designation"
                  type="text"
                  maxLength={100}
                  placeholder="e.g. Recruiter, SDE, Student"
                  value={form.designation}
                  onChange={updateField("designation")}
                />
              </div>
            </div>

            <StarRating
              value={form.rating}
              onChange={(rating) => setForm((prev) => ({ ...prev, rating }))}
            />

            <div className="fb-split-group">
              <div className="fb-field">
                <label htmlFor="fb-best-page">Which page was best?</label>
                <select
                  id="fb-best-page"
                  value={form.bestPage}
                  onChange={updateField("bestPage")}
                >
                  <option value="">Select a page</option>
                  {FEEDBACK_PAGES.map((page) => (
                    <option key={page} value={page}>
                      {page}
                    </option>
                  ))}
                </select>
              </div>

              <div className="fb-field">
                <label htmlFor="fb-best-why">Why?</label>
                <input
                  id="fb-best-why"
                  type="text"
                  maxLength={600}
                  placeholder="Animations, layout, projects..."
                  value={form.bestPageReason}
                  onChange={updateField("bestPageReason")}
                />
              </div>
            </div>

            <div className="fb-split-group">
              <div className="fb-field">
                <label htmlFor="fb-improve-page">Which page needs improvement?</label>
                <select
                  id="fb-improve-page"
                  value={form.improvePage}
                  onChange={updateField("improvePage")}
                >
                  <option value="">Select a page</option>
                  {FEEDBACK_PAGES.map((page) => (
                    <option key={page} value={page}>
                      {page}
                    </option>
                  ))}
                </select>
              </div>

              <div className="fb-field">
                <label htmlFor="fb-improve-what">What should improve?</label>
                <input
                  id="fb-improve-what"
                  type="text"
                  maxLength={600}
                  placeholder="Copy, spacing, mobile UX..."
                  value={form.improveDetails}
                  onChange={updateField("improveDetails")}
                />
              </div>
            </div>

            <div className="fb-field">
              <label htmlFor="fb-general">General feedback</label>
              <textarea
                id="fb-general"
                rows={4}
                maxLength={1500}
                placeholder="Any overall notes or suggestions..."
                value={form.generalFeedback}
                onChange={updateField("generalFeedback")}
              />
            </div>

            {status === "error" && (
              <p className="fb-error" role="alert">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="fb-submit"
              disabled={status === "submitting"}
            >
              <span>{status === "submitting" ? "Saving..." : "Submit Feedback"}</span>
              <Send size={16} />
            </button>
          </form>
        )}
      </section>
    </main>
  );
}