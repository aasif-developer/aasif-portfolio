
import { Link } from "react-router-dom";
import experienceData from "./experienceData";
import "./experience.css";

function Experience() {
  return (
    <main className="experience-page">

      {/* HERO */}
      <section className="experience-hero">
        <span className="experience-eyebrow">
          MY PROFESSIONAL JOURNEY
        </span>

        <h1>
          Experience<span>.</span>
        </h1>

        <p>
          My professional journey through internships,
          leadership and development experiences where
          I've applied my skills, collaborated with teams
          and contributed to meaningful work.
        </p>
      </section>

      {/* EXPERIENCE TIMELINE */}
      <section className="experience-section">

        <div className="experience-section-heading">
          <div>
            <span className="experience-eyebrow">
              CAREER TIMELINE
            </span>

            <h2>Where I've worked.</h2>

            <p>
              Learning, building and contributing through
              professional and leadership experiences.
            </p>
          </div>

          <span className="experience-count">
            {String(experienceData.length).padStart(2, "0")} Experiences
          </span>
        </div>

        <div className="experience-timeline">

          {experienceData.map((item) => (
            <article
              className="experience-card"
              key={item.id}
            >

              <div className="experience-marker">
                <span />
              </div>

              <div className="experience-card-content">

                {/* CARD HEADER */}
                <div className="experience-card-top">
                  <span className="experience-type">
                    {item.type}
                  </span>

                  <span className="experience-duration">
                    {item.duration}
                  </span>
                </div>

                {/* ROLE */}
                <h3>{item.role}</h3>

                <h4>{item.organization}</h4>

                <p className="experience-location">
                  {item.location}
                </p>

                {/* RESPONSIBILITIES */}
                <div className="experience-responsibilities">
                  <h5>Key Contributions</h5>

                  <ul className="experience-description">
                    {item.description.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                </div>

                {/* TECHNOLOGIES */}
                <div className="experience-technologies-section">
                  <h5>Technologies</h5>

                  <div className="experience-technologies">
                    {item.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </article>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="experience-cta">
        <span className="experience-eyebrow">
          WHAT'S NEXT?
        </span>

        <h2>
          The journey continues with achievements.
        </h2>

        <p>
          Discover the milestones, recognitions and
          accomplishments along my journey.
        </p>

        <Link
          to="/achievements"
          className="experience-cta-link"
        >
          Explore My Achievements
          <span aria-hidden="true"> →</span>
        </Link>
      </section>

    </main>
  );
}

export default Experience;
