import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Camera,
  Code2,
  Handshake,
  Lightbulb,
  Medal,
  Mic2,
  Trophy,
  Users,
} from "lucide-react";

import {
  achievementsData,
  leadershipData,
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

function optimizeCloudinaryUrl(url, width = 560) {
  if (!url || !url.includes("/image/upload/")) return url;
  return url.replace(
    "/image/upload/",
    `/image/upload/f_auto,q_auto:good,w_${width},c_limit/`
  );
}

function GalleryTile({ item }) {
  const thumbSrc = optimizeCloudinaryUrl(item.image, 560);

  return (
    <a
      className="gu-card"
      href={item.image}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${item.alt}`}
    >
      <img
        src={thumbSrc}
        alt={item.alt}
        loading="eager"
        decoding="async"
      />
    </a>
  );
}

function UnfurlingGallery({ photos }) {
  const bannerRef = useRef(null);
  const [inView, setInView] = useState(true);

  // Split flat photos into 4 balanced columns (6 tiles per column so parallax never exposes gaps)
  // Deduplicate URLs and place photos so no two visible tiles repeat on screen
  const columns = useMemo(() => {
    const unique = Array.from(
      new Map(photos.map((p) => [p.image, p])).values()
    );
    const len = unique.length;
    if (!len) return [[], [], [], []];

    const pick = (i) => unique[((i % len) + len) % len];

    return [
      [pick(12), pick(0), pick(1), pick(2), pick(3)],
      [pick(4), pick(5), pick(6), pick(7), pick(13)],
      [pick(8), pick(9), pick(10), pick(11), pick(len > 14 ? 14 : 1)],
      [pick(3), pick(13), pick(2), pick(0), pick(5)],
    ];
  }, [photos]);

  // Pause CSS animations automatically when scrolled off-screen
  useEffect(() => {
    const el = bannerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;

    const io = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { rootMargin: "150px 0px" }
    );
    io.observe(el);

    return () => io.disconnect();
  }, []);

  return (
    <section
      className="gallery-section"
      aria-label="Moments and memories gallery"
    >
      <div className="gallery-heading">
        <div className="gallery-heading-panel">
          <span className="gallery-eyebrow">Moments &amp; Memories</span>
          <h2>Moments beyond the milestones.</h2>
          <p>
            A glimpse into the workshops, hackathons, stages and memories that
            shaped my journey.
          </p>
        </div>

        <span className="gallery-heading-icon" aria-hidden="true">
          <Camera size={24} strokeWidth={1.7} />
        </span>
      </div>

      {/* Static Obsidian Box with Pure-CSS Looping 3D Unfurling Matrix */}
      <div className="gu-shell">
        <div
          ref={bannerRef}
          className={`gu-banner${inView ? " is-running" : ""}`}
        >
          <div className="gu-perspective">
            <div className="gu-vignette-v" aria-hidden="true" />
            <div className="gu-vignette-h" aria-hidden="true" />

            <div className="gu-matrix">
              {columns.map((col, colIdx) => (
                <div
                  key={`col-${colIdx}`}
                  className={`gu-col gu-col--${colIdx + 1}`}
                >
                  {col.map((item, itemIdx) => (
                    <GalleryTile
                      key={`${colIdx}-${item.id}-${itemIdx}`}
                      item={item}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Reduced-Motion Only Static Fallback */}
      <div className="gu-reduced-wall">
        {photos.map((item) => (
          <GalleryTile key={`rm-${item.id}`} item={item} />
        ))}
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <main className="achievements-page">
      {/* HERO */}
      <section className="achievements-hero">
        <div className="achievements-hero-panel">
          <span className="achievements-eyebrow">
            Milestones &amp; Recognition
          </span>

          <h1>
            Achievements<span>.</span>
          </h1>

          <p className="achievements-hero-description">
            Every milestone represents an opportunity to learn, challenge myself
            and grow through technology, campus leadership and meaningful
            experiences.
          </p>
        </div>
      </section>

      {/* ACHIEVEMENTS (2 x 2 Grid) */}
      <section className="achievements-section" aria-label="Achievements">
        <div className="achievements-heading">
          <div className="achievements-heading-panel">
            <span className="achievements-eyebrow">My Journey</span>
            <h2>Achievements.</h2>
            <p>
              Hackathon finalists, national rounds, and competitive milestones.
            </p>
          </div>
        </div>

        <div className="achievements-grid">
          {achievementsData.map((item) => {
            const Icon = achievementIcons[item.icon] || Trophy;

            return (
              <article className="metallic-card" key={item.id}>
                <div className="metallic-card__inner">
                  <div className="metallic-card__top">
                    <span className="metallic-card__badge">
                      <BadgeCheck size={15} strokeWidth={2} aria-hidden="true" />
                      <span>{item.number}</span>
                    </span>

                    <span className="metallic-card__tile" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                  </div>

                  <span className="metallic-card__category">
                    {item.category}
                  </span>

                  <h3>{item.title}</h3>
                  <h4>{item.subtitle}</h4>

                  <p className="metallic-card__desc">{item.description}</p>

                  <div className="metallic-card__bottom">
                    <span className="metallic-card__meta">{item.year}</span>

                    {item.detailsUrl && (
                      <a
                        href={item.detailsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="metallic-card__link"
                        aria-label={`View details for ${item.title}`}
                      >
                        <span>Details</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <span className="metallic-card__sheen" aria-hidden="true" />
                <span className="metallic-card__frame" aria-hidden="true" />
                <span className="metallic-card__rim" aria-hidden="true" />
              </article>
            );
          })}
        </div>
      </section>

      {/* LEADERSHIP (2 x 2 Grid) */}
      <section className="leadership-section" aria-label="Leadership">
        <div className="leadership-heading">
          <div className="achievements-heading-panel">
            <span className="achievements-eyebrow">Campus Involvement</span>
            <h2>Leadership.</h2>
            <p>
              Organizing events, hosting stages, and building communities on
              campus.
            </p>
          </div>
        </div>

        <div className="leadership-grid">
          {leadershipData.map((item) => {
            const Icon = leadershipIcons[item.icon] || Users;

            return (
              <article className="metallic-card" key={item.id}>
                <div className="metallic-card__inner">
                  <div className="metallic-card__top">
                    <span className="metallic-card__badge">
                      <BadgeCheck size={15} strokeWidth={2} aria-hidden="true" />
                      <span>{item.number}</span>
                    </span>

                    <span className="metallic-card__tile" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                  </div>

                  <span className="metallic-card__category">
                    {item.category}
                  </span>

                  <h3>{item.title}</h3>
                  <h4>{item.role}</h4>

                  <p className="metallic-card__desc">{item.description}</p>

                  {item.highlight && (
                    <div className="metallic-card__highlight">
                      <strong>{item.highlight}</strong>
                      <span>{item.highlightLabel}</span>
                    </div>
                  )}

                  {item.tags?.length > 0 && (
                    <div className="metallic-card__tags">
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  )}

                  <div className="metallic-card__bottom">
                    <span className="metallic-card__meta">
                      Campus Experience
                    </span>

                    {item.detailsUrl && (
                      <a
                        href={item.detailsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="metallic-card__link"
                        aria-label={`View details for ${item.title}`}
                      >
                        <span>Details</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <span className="metallic-card__sheen" aria-hidden="true" />
                <span className="metallic-card__frame" aria-hidden="true" />
                <span className="metallic-card__rim" aria-hidden="true" />
              </article>
            );
          })}
        </div>
      </section>

      {/* LOOPING 3D UNFURLING GALLERY (Desktop & Mobile) */}
      <UnfurlingGallery photos={galleryData} />

      {/* CTA */}
      <section className="achievements-cta">
        <div className="achievements-cta-panel">
          <span className="achievements-eyebrow">Beyond The Milestones</span>

          <h2>Let&apos;s create something meaningful together.</h2>

          <p>
            Open to internships, collaborations, and impactful software
            engineering opportunities.
          </p>

          <Link to="/contact" className="achievements-cta-link">
            <span>Let&apos;s Connect</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Achievements;