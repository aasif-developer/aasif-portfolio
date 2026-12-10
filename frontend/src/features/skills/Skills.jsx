
import { Link } from "react-router-dom";
import { skillsData } from "./skillsData";
import "./skills.css";

function Skills() {
  return (
    <main className="skills-page">
      <section className="skills-hero">
        <span className="skills-eyebrow">WHAT I WORK WITH</span>

        <h1>
          Technical <span>Skills.</span>
        </h1>

        <p>
          Technologies, tools, and fundamentals I use to
          build meaningful digital solutions.
        </p>
      </section>

      <section className="skills-section">
        <div className="skills-section-heading">
          <div>
            <span className="skills-eyebrow">MY TOOLKIT</span>
            <h2>Technologies I work with.</h2>
          </div>

          <span className="skills-count">
            {String(skillsData.length).padStart(2, "0")} Categories
          </span>
        </div>

        <div className="skills-grid">
          {skillsData.map((group) => (
            <article className="skill-card" key={group.id}>
              <div className="skill-card-header">
                <span className="skill-card-number">
                  {String(group.id).padStart(2, "0")}
                </span>
                <span className="skill-card-indicator" />
              </div>

              <h3>{group.category}</h3>

              <p className="skill-card-description">
                {group.description}
              </p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="skills-cta">
        <p>Want to know where I've applied these skills?</p>

        <Link
          to="/experience"
          className="button button-primary"
        >
          Discover My Experience <span>→</span>
        </Link>
      </section>
    </main>
  );
}

export default Skills;
