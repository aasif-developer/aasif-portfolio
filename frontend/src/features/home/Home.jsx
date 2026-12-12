
import Button from "../../components/ui/Button";
import Lanyard from "./Lanyard";

import {
  heroData,
  introductionData,
  highlights,
  lanyardData,
} from "./homeData";

import "./home.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-greeting">{heroData.greeting}</p>

          <h1>
            {heroData.firstName} <span>{heroData.lastName}</span>
          </h1>

          <h2>{heroData.role}</h2>

          <p className="hero-description">
            {heroData.description}
          </p>

          <div className="hero-actions">
            <Button href="/projects">
              View Projects <span>↗</span>
            </Button>

            <Button href="/resume.pdf" variant="secondary">
              Download Resume ↓
            </Button>
          </div>

          <div className="hero-socials">
            {heroData.socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.name} ↗
              </a>
            ))}
          </div>
        </div>

        {/* Interactive 3D Lanyard */}
        <div className="hero-visual">
          <div className="hero-lanyard">
            <Lanyard {...lanyardData} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Introduction() {
  return (
    <section className="introduction">
      <div className="introduction-container">
        <div className="introduction-heading">
          <p className="section-label">
            {introductionData.label}
          </p>

          <h2>
            {introductionData.title}{" "}
            <span>{introductionData.highlight}</span>
          </h2>
        </div>

        <div className="introduction-content">
          {introductionData.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuickHighlights() {
  return (
    <section className="quick-highlights">
      <div className="quick-highlights-container">
        <p className="section-label">A QUICK GLANCE</p>

        <h2>
          Beyond <span>the Code.</span>
        </h2>

        <div className="highlights-grid">
          {highlights.map((item) => (
            <article className="highlight-card" key={item.label}>
              <h3>{item.value}</h3>
              <p>{item.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <div className="home-page">
      <Hero />
      <Introduction />
      <QuickHighlights />

      <section className="home-cta">
        <Button href="/about">
          Discover My Story <span>→</span>
        </Button>
      </section>
    </div>
  );
}

export default Home;
