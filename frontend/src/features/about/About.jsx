
import { Link } from "react-router-dom";
import { aboutData } from "./aboutData";
import "./about.css";

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <p className="about-eyebrow">GET TO KNOW ME</p>
        <h1>
          About <span>Me</span>
        </h1>
        <p className="about-subtitle">{aboutData.subtitle}</p>
      </section>

      <section className="about-intro">
        <div className="about-section-heading">
          <p className="about-eyebrow">MY INTRODUCTION</p>
          <h2>A little about my journey.</h2>
        </div>

        <div className="about-intro-content">
          {aboutData.introduction.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="about-focus">
        <div className="about-section-heading">
          <p className="about-eyebrow">WHAT DRIVES ME</p>
          <h2>What I focus on.</h2>
        </div>

        <div className="about-focus-grid">
          {aboutData.focusAreas.map((item) => (
            <article className="about-focus-card" key={item.title}>
              <span className="about-card-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-education">
        <div className="about-section-heading">
          <p className="about-eyebrow">MY EDUCATION</p>
          <h2>Academic background.</h2>
        </div>

        <article className="about-education-card">
          <div>
            <p className="about-education-period">
              {aboutData.education.period}
            </p>
            <h3>{aboutData.education.degree}</h3>
            <p>{aboutData.education.institution}</p>
          </div>

          <div className="about-education-result">
            <strong>{aboutData.education.result}</strong>
            <span>{aboutData.education.recognition}</span>
          </div>
        </article>
      </section>

      <section className="about-highlights">
        <div className="about-section-heading">
          <p className="about-eyebrow">BEYOND THE CLASSROOM</p>
          <h2>Experiences that shaped me.</h2>
        </div>

        <div className="about-highlights-grid">
          {aboutData.highlights.map((item) => (
            <article className="about-highlight-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <p className="about-eyebrow">WHAT'S NEXT?</p>
        <h2>Curious about what I create?</h2>
        <p>Explore the projects I've worked on and the problems I've solved.</p>
        <Link to="/projects" className="button button-primary">
          Explore What I Build <span>→</span>
        </Link>
      </section>
    </main>
  );
}

export default About;
