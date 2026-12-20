import { Link } from "react-router-dom";
import Lanyard from "./Lanyard";
import MeteorGrid from "../../components/ui/MeteorGridBackground";

import {
  heroData,
  highlights,
  lanyardData,
  aboutData,
} from "./aboutData";

import "./about.css";

/* =================================
   HOME HERO
================================= */

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-welcome" aria-hidden="true">
        <span className="hero-welcome-small">WELCOME TO MY</span>
        <span className="hero-welcome-big">PORTFOLIO</span>
      </div>
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-greeting">
            {heroData.greeting}
          </p>

          <h1>
            {heroData.firstName}{" "}
            <span>{heroData.lastName}</span>
          </h1>

          <h2>{heroData.role}</h2>

          <p className="hero-description">
            {heroData.description}
          </p>

          <div className="hero-socials">
            {heroData.socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target={social.external ? "_blank" : undefined}
                rel={
                  social.external
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                {social.name}
                <span aria-hidden="true">
                  {social.external ? " ↗" : " →"}
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-lanyard">
            <Lanyard {...lanyardData} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* =================================
   QUICK HIGHLIGHTS
================================= */

function QuickHighlights() {
  return (
    <section className="quick-highlights">
      <div className="quick-highlights-container">
        <p className="section-label">
          A QUICK GLANCE
        </p>

        <h2>
          Beyond <span>the Code.</span>
        </h2>

        <div className="highlights-orbit">
          <div className="orbit-track">
            {highlights.map((item, index) => (
              <div
                className={`orbit-position orbit-position-${index + 1}`}
                key={item.label}
              >
                <article className="orbit-card">
                  <div className="orbit-card-content">
                    <h3>{item.value}</h3>
                    <p>{item.label}</p>
                    <span>{item.detail}</span>
                  </div>
                </article>
              </div>
            ))}
          </div>

          <div className="orbit-center">
            <span>MORE THAN</span>
            <strong>CODE.</strong>
            <span>REAL EXPERIENCES</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =================================
   ABOUT INTRODUCTION
================================= */

function AboutHero() {
  return (
    <section className="about-hero" id="about">
      <p className="about-eyebrow">
        {aboutData.hero.eyebrow}
      </p>

      <h2>
        {aboutData.hero.title}{" "}
        <span>{aboutData.hero.highlight}</span>
      </h2>

      <p className="about-hero-subtitle">
        {aboutData.hero.subtitle}
      </p>
    </section>
  );
}

/* =================================
   JOURNEY
================================= */

function Journey() {
  return (
    <section className="about-section about-journey">
      <div className="about-section-heading">
        <p className="about-eyebrow">
          {aboutData.journey.eyebrow}
        </p>

        <h2>{aboutData.journey.title}</h2>
      </div>

      <div className="about-journey-content">
        {aboutData.journey.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}

/* =================================
   EDUCATION
================================= */

function Education() {
  const { education } = aboutData;

  return (
    <section className="about-section about-education">
      <div className="about-section-heading">
        <p className="about-eyebrow">
          {education.eyebrow}
        </p>

        <h2>{education.title}</h2>
      </div>

      <div className="about-education-list">
        {education.qualifications.map((item) => (
          <article
            className="about-education-card"
            key={item.level}
          >
            <div className="about-education-main">
              <span className="about-education-level">
                {item.level}
              </span>

              <span className="about-education-period">
                {item.period}
              </span>

              <h3>{item.degree}</h3>

              <p className="about-education-institution">
                {item.institution}
              </p>
            </div>

            <div className="about-education-result">
              <strong>{item.result}</strong>
              <span>{item.recognition}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* =================================
   BEYOND DEVELOPMENT
================================= */

function BeyondDevelopment() {
  return (
    <section className="about-section about-beyond">
      <div className="about-section-heading">
        <p className="about-eyebrow">
          {aboutData.beyond.eyebrow}
        </p>

        <h2>{aboutData.beyond.title}</h2>
      </div>

      <div className="about-beyond-grid">
        {aboutData.beyond.items.map((item, index) => (
          <article
            className="about-beyond-card"
            key={item.title}
          >
            <span className="about-card-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* =================================
   LOOKING AHEAD
================================= */

function LookingAhead() {
  return (
    <section className="about-looking-ahead">
      <p className="about-eyebrow">
        {aboutData.lookingAhead.eyebrow}
      </p>

      <h2>{aboutData.lookingAhead.title}</h2>

      <p>{aboutData.lookingAhead.description}</p>
    </section>
  );
}

/* =================================
   PROJECTS CTA
================================= */

function AboutCTA() {
  return (
    <section className="about-cta">
      <p className="about-eyebrow">
        {aboutData.cta.eyebrow}
      </p>

      <h2>{aboutData.cta.title}</h2>

      <p>{aboutData.cta.description}</p>

      <Link to="/projects" className="about-cta-link">
        {aboutData.cta.buttonText}
        <span aria-hidden="true"> →</span>
      </Link>
    </section>
  );
}

/* =================================
   COMBINED HOME PAGE
================================= */

function About() {
  return (
    <main className="home-page">
      {/* FULL-PAGE METEOR GRID BACKGROUND (light champagne floor) */}
      <MeteorGrid
        className="about-meteor-grid"
        backgroundColor="#F7F5F0"
        blockColor="#E8D9B0"
        glowColor="#D9BC72"
        scanColor="#F2DC96"
        meteorColor="#B8955A"
        shardColor="#D4B87A"
        fieldHeight={0.75}
        waves={2}
        waveDuration={7}
        waveWidth={12}
        waveLift={0.22}
        wallGlow={0.3}
        meteors={true}
        meteorInterval={3}
        meteorFlight={1.8}
        clickPulse={false}
        parallax={0.2}
        bloom={0.25}
        vignette={0.12}
        riseIn={true}
      />

      <Hero />

      <QuickHighlights />

      <div className="home-about-content">
        <AboutHero />
        <Journey />
        <Education />
        <BeyondDevelopment />
        <LookingAhead />
        <AboutCTA />
      </div>
    </main>
  );
}

export default About;