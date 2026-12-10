
import { Link } from "react-router-dom";
import experienceData from "./experienceData";
import "./experience.css";

function Experience() {
  return (
    <main className="experience-page">
      <section className="experience-hero">
        <span className="experience-eyebrow">
          MY PROFESSIONAL JOURNEY
        </span>

        <h1>
          Experience<span>.</span>
        </h1>

        <p>
          My professional experiences, internships and contributions
          where I've developed my technical skills and worked with teams.
        </p>
      </section>

      <section className="experience-section">
        <div className="experience-section-heading">
          <span>CAREER TIMELINE</span>
          <h2>Where I've worked.</h2>
          <p>
            A journey of learning, building and contributing through
            real-world experiences.
          </p>
        </div>

        <div className="experience-timeline">
          {experienceData.map((item) => (
            <article className="experience-card" key={item.id}>
              <div className="experience-marker">
                <span />
              </div>

              <div className="experience-card-content">
                <div className="experience-card-top">
                  <span className="experience-type">
                    {item.type}
                  </span>

                  <span className="experience-duration">
                    {item.duration}
                  </span>
                </div>

                <h3>{item.role}</h3>

                <h4>{item.organization}</h4>

                <p className="experience-location">
                  {item.institution} · {item.location}
                </p>

                <ul className="experience-description">
                  {item.description.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>

                <div className="experience-technologies">
                  {item.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-cta">
        <p>What's next?</p>
        <h2>Beyond experience, achievements.</h2>

        <Link
          to="/achievements"
          className="button button-primary"
        >
          Explore My Achievements <span>→</span>
        </Link>
      </section>
    </main>
  );
}

export default Experience;
