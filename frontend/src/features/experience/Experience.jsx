import { Link } from "react-router-dom";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Calendar,
  Layers,
  MapPin,
} from "lucide-react";
import experienceData from "./experienceData";
import ExperienceTaxiway from "./ExperienceTaxiway";
import "./experience.css";

function Experience() {
  const handleSelectExperience = (id) => {
    const target = document.getElementById(`experience-${id}`);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="experience-page">
      {/* Unified Frosted Hero Panel */}
      <section className="experience-hero">
        <div className="experience-hero-panel">
          <p className="experience-eyebrow">My Professional Journey</p>

          <h1>
            Experience<span>.</span>
          </h1>

          <p className="experience-hero-description">
            My journey through internships, campus leadership, and real-world
            product engineering — applying full-stack and backend skills to
            deliver impactful software.
          </p>
        </div>
      </section>

      {/* Scroll-Driven Taxiing Jet Career Runway (3 Stations -> Takeoff) */}
      <ExperienceTaxiway
        experiences={experienceData}
        onSelectExperience={handleSelectExperience}
      />

      {/* Full Static Detailed Experience Cards */}
      <section
        className="experience-section"
        aria-label="Detailed experience timeline"
      >
        <div className="experience-section-heading">
          <div className="experience-heading-panel">
            <span className="experience-eyebrow">Career Timeline</span>
            <h2>Where I&apos;ve worked.</h2>
            <p>
              Detailed breakdown of my roles, engineering contributions, and the
              technologies used across each milestone.
            </p>
          </div>

          <span className="experience-count">
            <Briefcase size={14} aria-hidden="true" />
            <span>
              {String(experienceData.length).padStart(2, "0")} Experiences
            </span>
          </span>
        </div>

        <div className="experience-timeline">
          {experienceData.map((item, idx) => (
            <article
              id={`experience-${item.id}`}
              className="experience-card"
              key={item.id}
            >
              <div className="experience-marker" aria-hidden="true">
                <span>{String(idx + 1).padStart(2, "0")}</span>
              </div>

              <div className="experience-card-content">
                <div className="experience-card-top">
                  <span className="experience-type">{item.type}</span>

                  <span className="experience-duration">
                    <Calendar size={13} aria-hidden="true" />
                    <span>{item.duration}</span>
                  </span>
                </div>

                <h3>{item.role}</h3>

                <div className="experience-org-row">
                  <h4>
                    <Building2 size={15} aria-hidden="true" />
                    <span>{item.organization}</span>
                  </h4>

                  <p className="experience-location">
                    <MapPin size={14} aria-hidden="true" />
                    <span>{item.location}</span>
                  </p>
                </div>

                <div className="experience-responsibilities">
                  <h5>Key Contributions</h5>

                  <ul className="experience-description">
                    {item.description.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="experience-technologies-section">
                  <h5>
                    <Layers size={14} aria-hidden="true" />
                    <span>Technologies</span>
                  </h5>

                  <div className="experience-technologies">
                    {item.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Unified Frosted CTA Panel */}
      <section className="experience-cta">
        <div className="experience-cta-panel">
          <span className="experience-eyebrow">What&apos;s Next?</span>

          <h2>The journey continues with achievements.</h2>

          <p>
            Discover the milestones, recognitions, and accomplishments along my
            engineering and leadership journey.
          </p>

          <Link to="/achievements" className="experience-cta-link">
            <span>Explore My Achievements</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Experience;