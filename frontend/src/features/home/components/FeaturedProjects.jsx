
import { Link } from "react-router-dom";
import Button from "../../../components/ui/Button";

const projects = [
  {
    title: "REVIBE '26",
    category: "Event Management Platform",
    description:
      "A national-level technical symposium platform featuring event registrations, payment tracking, confirmation workflows, and admin dashboards.",
    technologies: ["React", "Vite", "Tailwind CSS", "Supabase"],
    link: "https://github.com/aasif-developer/revibe-26",
  },
  {
    title: "SGC EXAGENT AI 2026",
    category: "Event Management Platform",
    description:
      "A platform built to simplify team allocation, coordinator management, and payment status tracking for a student event.",
    technologies: ["React", "Supabase", "Tailwind CSS", "Vercel"],
    link: "https://github.com/aasif-developer/sgc-exagent-ai-2026",
  },
  {
    title: "Fast & Foodious",
    category: "Food Ordering Application",
    description:
      "A canteen pre-ordering application with order tracking and digital token management.",
    technologies: ["HTML", "CSS", "JavaScript", "Firebase"],
    link: "https://github.com/aasif-developer/fast_foodious",
  },
];

function FeaturedProjects() {
  return (
    <section className="featured-projects">
      <div className="featured-projects-container">
        <div className="section-header">
          <div>
            <p className="section-label">MY WORK</p>
            <h2>
              Featured <span>Projects.</span>
            </h2>
            <p className="section-description">
              Some of the projects I've worked on.
            </p>
          </div>

          <Link to="/projects" className="view-all-link">
            View all projects ↗
          </Link>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-card-top">
                <span className="project-number">
                  0{index + 1}
                </span>
                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Source Code ↗
              </a>
            </article>
          ))}
        </div>

        <div className="projects-bottom">
          <Button href="/projects" variant="secondary">
            Explore All Projects ↗
          </Button>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProjects;
