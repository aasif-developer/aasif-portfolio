
import { Link } from "react-router-dom";
import { aboutData } from "./aboutData";
import "./about.css";

function AboutHero() {
  return (
    <section className="about-hero">
      <p className="about-eyebrow">{aboutData.hero.eyebrow}</p>

      <h1>
        {aboutData.hero.title}{" "}
        <span>{aboutData.hero.highlight}</span>
      </h1>

      <p className="about-hero-subtitle">
        {aboutData.hero.subtitle}
      </p>
    </section>
  );
}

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

function Education() {
  const { education } = aboutData;

  return (
    <section className="about-section about-education">
      <div className="about-section-heading">
        <p className="about-eyebrow">{education.eyebrow}</p>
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
          <article className="about-beyond-card" key={item.title}>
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

function AboutCTA() {
  return (
    <section className="about-cta">
      <p className="about-eyebrow">{aboutData.cta.eyebrow}</p>

      <h2>{aboutData.cta.title}</h2>

      <p>{aboutData.cta.description}</p>

      <Link to="/projects" className="about-cta-link">
        {aboutData.cta.buttonText}
        <span aria-hidden="true"> →</span>
      </Link>
    </section>
  );
}

function About() {
  return (
    <main className="about-page">
      <AboutHero />
      <Journey />
      <Education />
      <BeyondDevelopment />
      <LookingAhead />
      <AboutCTA />
    </main>
  );
}

export default About;
