
import { Link } from "react-router-dom";
import { skillsData, foundationsData } from "./skillsData";
import "./skills.css";

function Skills() {
  return (
    <main className="skills-page">

      {/* HERO */}
      <section className="skills-hero">
        <span className="skills-eyebrow">
          MY TECHNICAL EXPERTISE
        </span>

        <h1>
          What I Know. <span>What I Build.</span>
        </h1>

        <p>
          Exploring technology through hands-on development,
          from backend engineering to interactive frontend
          experiences.
        </p>
      </section>

      {/* DEVELOPMENT STACK */}
      <section className="skills-section">

        <div className="skills-section-heading">
          <div>
            <span className="skills-eyebrow">
              MY DEVELOPMENT STACK
            </span>

            <h2>Technologies I work with.</h2>

            <p>
              The languages, frameworks and tools I use
              throughout my development workflow.
            </p>
          </div>

          <span className="skills-count">
            {String(skillsData.length).padStart(2, "0")} Categories
          </span>
        </div>

        <div className="skills-grid">
          {skillsData.map((group) => (
            <article
              className={`skill-card ${
                group.featured ? "skill-card-featured" : ""
              }`}
              key={group.id}
            >
              <div className="skill-card-header">
                <span className="skill-card-number">
                  {String(group.id).padStart(2, "0")}
                </span>

                {group.featured && (
                  <span className="skill-featured-label">
                    PRIMARY FOCUS
                  </span>
                )}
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

      {/* COMPUTER SCIENCE FOUNDATIONS */}
      <section className="foundations-section">

        <div className="skills-section-heading">
          <div>
            <span className="skills-eyebrow">
              ENGINEERING FUNDAMENTALS
            </span>

            <h2>Computer Science Foundations.</h2>

            <p>
              Core concepts that support my understanding
              of software development and problem-solving.
            </p>
          </div>
        </div>

        <div className="foundations-grid">
          {foundationsData.map((item, index) => (
            <article
              className="foundation-card"
              key={item.title}
            >
              <span className="foundation-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="skills-cta">
        <span className="skills-eyebrow">
          WHAT'S NEXT?
        </span>

        <h2>Want to know where I've applied these skills?</h2>

        <p>
          Explore my professional experience, responsibilities
          and contributions.
        </p>

        <Link
          to="/experience"
          className="skills-cta-link"
        >
          Discover My Experience
          <span aria-hidden="true"> →</span>
        </Link>
      </section>

    </main>
  );
}

export default Skills;
