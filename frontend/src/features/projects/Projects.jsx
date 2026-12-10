
import { Link } from "react-router-dom";
import { projectsData } from "./projectsData";
import "./projects.css";

// Reusable project card within this page
function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-category">{project.category}</span>
        <span className="project-number">{project.number}</span>
      </div>

      <div className="project-card-content">
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>

        <div className="project-tech-stack">
          {project.technologies.map((technology) => (
            <span className="project-tech-tag" key={technology}>
              {technology}
            </span>
          ))}
        </div>

        <ul className="project-features">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>

      {(project.liveUrl || project.githubUrl) && (
        <div className="project-card-links">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              Live Demo <span>↗</span>
            </a>
          )}

          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer">
              GitHub <span>↗</span>
            </a>
          )}
        </div>
      )}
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

        <p>
          A collection of applications and solutions I've developed through
          learning, experimentation, and real-world experiences.
        </p>
      </section>

      <section className="projects-section">
        <div className="projects-section-heading">
          <div>
            <p className="projects-eyebrow">SELECTED PROJECTS</p>
            <h2>Things I've worked on.</h2>
          </div>

          <span className="projects-count">
            {String(projectsData.length).padStart(2, "0")} Projects
          </span>
        </div>

        <div className="projects-grid">
          {projectsData.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      </section>

      <section className="projects-cta">
        <p className="projects-eyebrow">WHAT'S NEXT?</p>
        <h2>Explore the technologies behind my work.</h2>

        <p>
          Discover the tools and technologies I use to build my applications.
        </p>

        <Link to="/skills" className="button button-primary">
          See My Technical Skills <span>→</span>
        </Link>
      </section>
    </main>
  );
}

export default Projects;
