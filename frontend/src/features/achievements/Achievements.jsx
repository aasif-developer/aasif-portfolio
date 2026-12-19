
import { Link } from "react-router-dom";
import {
  Trophy,
  Award,
  Code2,
  Medal,
  Users,
  Mic2,
  Lightbulb,
  Handshake,
  ArrowUpRight,
  Camera,
} from "lucide-react";

import {
  achievementsData,
  leadershipData,
  leadershipHighlights,
  galleryData,
} from "./achievementsData";

import "./achievements.css";

const achievementIcons = {
  trophy: Trophy,
  award: Award,
  code: Code2,
  medal: Medal,
};

const leadershipIcons = {
  users: Users,
  mic: Mic2,
  lightbulb: Lightbulb,
  handshake: Handshake,
};

function Achievements() {
  return (
    <main className="achievements-page">

      {/* HERO */}
      <section className="achievements-hero">
        <span className="achievements-eyebrow">
          MILESTONES & RECOGNITION
        </span>

        <h1>
          Achievements<span>.</span>
        </h1>

        <p>
          Every milestone represents an opportunity to learn,
          challenge myself and grow through technology,
          leadership and meaningful experiences.
        </p>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="achievements-section">
        <div className="achievements-heading">
          <span>MY JOURNEY</span>

          <h2>Milestones worth sharing.</h2>

          <p>
            A collection of hackathon experiences, recognitions
            and milestones throughout my academic journey.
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

                <p className="achievement-description">
                  {item.description}
                </p>

                <div className="achievement-card-bottom">
                  <span>{item.year}</span>

                  {item.detailsUrl && (
                    <a
                      href={item.detailsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="achievement-details-link"
                      aria-label={`View details for ${item.title}`}
                    >
                      View Details
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="leadership-section">
        <div className="leadership-heading">
          <span>LEADERSHIP & CAMPUS INVOLVEMENT</span>

          <h2>Leading beyond technology.</h2>

          <p>
            Beyond writing code, I believe in bringing people
            together, taking initiative and creating meaningful
            experiences through teamwork and leadership.
          </p>
        </div>

        <div className="leadership-highlights">
          {leadershipHighlights.map((item) => (
            <div
              className="leadership-highlight"
              key={item.label}
            >
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div className="leadership-grid">
          {leadershipData.map((item) => {
            const Icon = leadershipIcons[item.icon];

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

                  {item.detailsUrl && (
                    <a
                      href={item.detailsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="leadership-details-link"
                      aria-label={`View details for ${item.title}`}
                    >
                      View Details
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* GALLERY WALL */}
      <section className="gallery-section">
        <div className="gallery-heading">
          <div>
            <span className="gallery-eyebrow">
              MOMENTS & MEMORIES
            </span>

            <h2>Moments beyond the milestones.</h2>

            <p>
              A glimpse into the workshops, events, hackathons
              and experiences that shaped my journey.
            </p>
          </div>

          <span className="gallery-heading-icon">
            <Camera size={25} strokeWidth={1.6} />
          </span>
        </div>

        <div className="gallery-events">
          {galleryData.map((event) => (
            <section
              className="gallery-event"
              key={event.id}
              aria-label={event.title}
            >
              <div className="gallery-event-heading">
                <div>
                  <span className="gallery-event-category">
                    {event.category}
                  </span>

                  <h3>{event.title}</h3>

                  <p>{event.description}</p>
                </div>

                <span className="gallery-photo-count">
                  {event.images.length} Photos
                </span>
              </div>

              <div className="gallery-grid">
                {event.images.map((photo) => (
                  <a
                    className="gallery-item"
                    href={photo.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={photo.id}
                    aria-label={`View ${photo.alt}`}
                  >
                    <img
                      src={photo.image}
                      alt={photo.alt}
                      loading="lazy"
                    />

                    <div className="gallery-overlay">
                      <span>{event.category}</span>

                      <div className="gallery-caption">
                        <h3>{event.title}</h3>

                        <ArrowUpRight size={20} />
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="achievements-cta">
        <p>BEYOND THE MILESTONES</p>

        <h2>
          Let's create something meaningful together.
        </h2>

        <Link
          to="/contact"
          className="button button-primary"
        >
          Let's Connect <span>→</span>
        </Link>
      </section>

    </main>
  );
}

export default Achievements;
