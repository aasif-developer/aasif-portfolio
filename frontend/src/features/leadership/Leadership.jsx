
import { Link } from "react-router-dom";
import {
  Users,
  Mic2,
  Lightbulb,
  Handshake,
  ArrowUpRight,
} from "lucide-react";

import leadershipData from "./leadershipData";
import "./leadership.css";

const leadershipIcons = {
  1: Users,
  2: Mic2,
  3: Lightbulb,
  4: Handshake,
};

function Leadership() {
  return (
    <main className="leadership-page">
      {/* Hero */}
      <section className="leadership-hero">
        <span className="leadership-eyebrow">
          LEADERSHIP & CAMPUS INVOLVEMENT
        </span>

        <h1>
          Leadership<span>.</span>
        </h1>

        <p>
          Beyond writing code, I believe in bringing people together,
          taking initiative and creating meaningful experiences
          through teamwork and leadership.
        </p>
      </section>

      {/* Highlights */}
      <section className="leadership-highlights">
        <div className="leadership-highlight">
          <strong>50+</strong>
          <span>Workshops & Events</span>
        </div>

        <div className="leadership-highlight">
          <strong>1,500+</strong>
          <span>Audience Reached</span>
        </div>

        <div className="leadership-highlight">
          <strong>4</strong>
          <span>Languages Spoken</span>
        </div>
      </section>

      {/* Leadership cards */}
      <section className="leadership-section">
        <div className="leadership-section-heading">
          <span>MY INVOLVEMENT</span>
          <h2>Leading beyond technology.</h2>
          <p>
            Experiences that helped me develop communication,
            coordination and teamwork skills.
          </p>
        </div>

        <div className="leadership-grid">
          {leadershipData.map((item) => {
            const Icon = leadershipIcons[item.id];

            return (
              <article
                className="leadership-card"
                key={item.id}
              >
                <div className="leadership-card-top">
                  <span className="leadership-number">
                    {item.number}
                  </span>

                  <span className="leadership-icon">
                    <Icon size={23} strokeWidth={1.7} />
                  </span>
                </div>

                <span className="leadership-category">
                  {item.category}
                </span>

                <h3>{item.title}</h3>

                <h4>{item.role}</h4>

                <p className="leadership-description">
                  {item.description}
                </p>

                <div className="leadership-card-highlight">
                  <strong>{item.highlight}</strong>
                  <span>{item.highlightLabel}</span>
                </div>

                <div className="leadership-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="leadership-card-bottom">
                  <span>Campus Experience</span>
                  <ArrowUpRight size={18} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="leadership-cta">
        <p>LET'S BUILD SOMETHING TOGETHER</p>

        <h2>Have an idea or opportunity?</h2>

        <Link to="/contact" className="button button-primary">
          Let's Connect <span>→</span>
        </Link>
      </section>
    </main>
  );
}

export default Leadership;
