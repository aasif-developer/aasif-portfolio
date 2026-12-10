
import { Link } from "react-router-dom";
import {
  Trophy,
  Award,
  Code2,
  Medal,
  ArrowUpRight,
} from "lucide-react";

import achievementsData from "./achievementsData";
import "./achievements.css";

const achievementIcons = {
  trophy: Trophy,
  award: Award,
  code: Code2,
  medal: Medal,
};

function Achievements() {
  return (
    <main className="achievements-page">
      {/* Hero */}
      <section className="achievements-hero">
        <span className="achievements-eyebrow">
          MILESTONES & RECOGNITION
        </span>

        <h1>
          Achievements<span>.</span>
        </h1>

        <p>
          Every milestone represents an opportunity to learn,
          challenge myself and grow through technology.
        </p>
      </section>

      {/* Achievement cards */}
      <section className="achievements-section">
        <div className="achievements-heading">
          <span>MY JOURNEY</span>
          <h2>Milestones worth sharing.</h2>
          <p>
            A collection of hackathon experiences, recognitions
            and milestones from my journey.
          </p>
        </div>

        <div className="achievements-grid">
          {achievementsData.map((item) => {
            const Icon = achievementIcons[item.icon];

            return (
              <article
                className="achievement-card"
                key={item.id}
              >
                <div className="achievement-card-top">
                  <span className="achievement-number">
                    {item.number}
                  </span>

                  <span className="achievement-icon">
                    <Icon size={24} strokeWidth={1.7} />
                  </span>
                </div>

                <span className="achievement-category">
                  {item.category}
                </span>

                <h3>{item.title}</h3>

                <h4>{item.subtitle}</h4>

                <p>{item.description}</p>

                <div className="achievement-card-bottom">
                  <span>{item.year}</span>
                  <ArrowUpRight size={18} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="achievements-cta">
        <p>BEYOND THE MILESTONES</p>

        <h2>Leadership is part of my journey.</h2>

        <Link
          to="/leadership"
          className="button button-primary"
        >
          Discover My Leadership <span>→</span>
        </Link>
      </section>
    </main>
  );
}

export default Achievements;
