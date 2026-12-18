
import { Link } from "react-router-dom";
import Lanyard from "./Lanyard";

import {
  heroData,
  highlights,
  lanyardData,
} from "./homeData";

import "./home.css";

function Hero() {
  return (
    <section className="hero">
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
                target={
                  social.external ? "_blank" : undefined
                }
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

function Home() {
  return (
    <div className="home-page">
      <Hero />

      <QuickHighlights />

      <section className="home-cta">
        <Link to="/about" className="home-cta-link">
          Discover My Story
          <span aria-hidden="true"> →</span>
        </Link>
      </section>
    </div>
  );
}

export default Home;
