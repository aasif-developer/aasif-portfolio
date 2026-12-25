import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, Layers, Sparkles } from "lucide-react";
import { projectsData } from "./projectsData";
import ProjectOrbit from "./ProjectOrbit";
import "./projects.css";

function GitHubIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function ProjectImage({ project }) {
  return (
    <div className="project-image-wrapper">
      {project.imageUrl ? (
        <img
          src={project.imageUrl}
          alt={project.imageAlt || `${project.title} project screenshot`}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      ) : (
        <div className="project-image-placeholder">
          <span>PROJECT PREVIEW</span>
          <strong>{project.title}</strong>
          <p>Project screenshot coming soon.</p>
        </div>
      )}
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

function ProjectLinks({ liveUrl, githubUrl }) {
  if (!liveUrl && !githubUrl) return null;

  return (
    <div className="project-card-links">
      {liveUrl && (
        <a
          className="project-action-btn project-action-primary"
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Live Demo</span>
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      )}

      {githubUrl && (
        <a
          className="project-action-btn project-action-secondary"
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitHubIcon size={15} />
          <span>GitHub</span>
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article id={`project-${project.number}`} className="project-card">
      {/* 1. Pic */}
      <ProjectImage project={project} />

      {/* 2. Title & Details */}
      <div className="project-card-content">
        <div className="project-badges">
          <span className="project-category">{project.category}</span>
          {project.featured && (
            <span className="project-featured-badge">
              <Sparkles size={11} aria-hidden="true" />
              Featured
            </span>
          )}
        </div>

        <h2 className="project-title">{project.title}</h2>

        <p className="project-description">{project.description}</p>

        {/* Live Demo & GitHub right above Impact badges */}
        <ProjectLinks
          liveUrl={project.liveUrl}
          githubUrl={project.githubUrl}
        />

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
          <h3>
            <Layers size={14} aria-hidden="true" />
            <span>Technologies</span>
          </h3>
          <ProjectTechStack technologies={project.technologies} />
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const handleSelectProject = (projectNumber) => {
    const target = document.getElementById(`project-${projectNumber}`);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="projects-page">
      {/* Unified Frosted Hero Panel */}
      <section className="projects-hero">
        <div className="projects-hero-panel">
          <p className="projects-eyebrow">Real-World Projects</p>

          <h1>
            Projects I&apos;ve <span>Built.</span>
          </h1>

          <p className="projects-hero-description">
            Real-world applications and practical solutions built for live
            events, workshops, and everyday use through hands-on engineering.
          </p>
        </div>
      </section>

      {/* Non-Sticky 3D Orbit Sphere (Only the 4 Projects, Continuous Spin) */}
      <section
        className="projects-orbit-section"
        aria-label="Project gallery showcase"
      >
        <ProjectOrbit
          projects={projectsData}
          onSelectProject={handleSelectProject}
        />
      </section>

      {/* All 4 Full Static Solid Project Cards */}
      <section className="projects-section" aria-label="Featured projects">
        <div className="projects-grid">
          {projectsData.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="projects-cta">
        <div className="projects-cta-panel">
          <p className="projects-eyebrow">What&apos;s Next?</p>

          <h2>Discover the experience behind my work.</h2>

          <p>
            Explore my professional journey, responsibilities and the
            experiences that have shaped my development skills.
          </p>

          <Link to="/experience" className="projects-cta-link">
            <span>Discover My Experience</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Projects;