
import { Link } from "react-router-dom";
import { projectsData } from "./projectsData";
import "./projects.css";

function ProjectImage({ project }) {
  const destination = project.liveUrl || project.githubUrl;

  const imageContent = project.imageUrl ? (
    <img
      src={project.imageUrl}
      alt={project.imageAlt || `${project.title} project screenshot`}
      loading="lazy"
    />
  ) : (
    <div className="project-image-placeholder">
      <span>PROJECT PREVIEW</span>
      <strong>{project.title}</strong>
      <p>Project screenshot coming soon.</p>
    </div>
  );

  return (
    <div className="project-image-wrapper">
      {destination ? (
        <a
          className="project-image-link"
          href={destination}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} project`}
        >
          {imageContent}

          <span className="project-image-overlay">
            View Project <span aria-hidden="true">↗</span>
          </span>
        </a>
      ) : (
        imageContent
      )}
    </div>
  );
}

function ProjectLinks({ liveUrl, githubUrl }) {
  if (!liveUrl && !githubUrl) return null;

  return (
    <div className="project-card-links">
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Live Demo <span aria-hidden="true">↗</span>
        </a>
      )}

      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}

function ProjectTechStack({ technologies = [] }) {
  return (
    <div className="project-tech-stack">
      {technologies.map((technology) => (
        <span className="project-tech-tag" key={technology}>
          {technology}
        </span>
      ))}
    </div>
  );
}

function ProjectImpact({ impact = [] }) {
  if (!impact.length) return null;

  return (
    <div className="project-impact">
      {impact.map((item) => (
        <div className="project-impact-item" key={item.label}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <h2>{project.title}</h2>

      <ProjectImage project={project} />

      <div className="project-card-content">
        <span className="project-category">
          {project.category}
        </span>

        <p className="project-description">
          {project.description}
        </p>

        <ProjectImpact impact={project.impact} />

        <div className="project-contributions">
          <h3>Key Contributions</h3>

          <ul className="project-features">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="project-technologies">
          <h3>Technologies</h3>
          <ProjectTechStack technologies={project.technologies} />
        </div>
      </div>

      <ProjectLinks
        liveUrl={project.liveUrl}
        githubUrl={project.githubUrl}
      />
    </article>
  );
}

function Projects() {
  return (
    <main className="projects-page">
      <section className="projects-hero">
        <p className="projects-eyebrow">MY WORK</p>

        <h1>
          Projects I've <span>Built.</span>
        </h1>

        <p className="projects-hero-description">
          A collection of applications and practical solutions
          I've developed through hands-on experience,
          experimentation and continuous learning.
        </p>
      </section>

      <section className="projects-section">
        <div className="projects-grid">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.number}
              project={project}
            />
          ))}
        </div>
      </section>

      <section className="projects-cta">
        <p className="projects-eyebrow">WHAT'S NEXT?</p>

        <h2>
          Explore the technologies behind my work.
        </h2>

        <p>
          Discover the tools, technologies and skills I use
          to turn ideas into working applications.
        </p>

        <Link to="/skills" className="projects-cta-link">
          See My Technical Skills
          <span aria-hidden="true"> →</span>
        </Link>
      </section>
    </main>
  );
}

export default Projects;
