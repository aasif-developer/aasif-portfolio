
import { Link } from "react-router-dom";

const experiences = [
  {
    role: "Administrator",
    organization: "Student Guidance Cell (SGC), CAHCET",
    duration: "May 2026 – Present",
    description:
      "Contributing to student initiatives, event coordination, and development of digital platforms for the Student Guidance Cell.",
    type: "Leadership",
  },
  {
    role: "Design & Development Intern",
    organization: "Azero Tech",
    duration: "June 2026 – July 2026",
    description:
      "Worked on UI design and frontend development, creating dashboard interfaces using React, Vite, and Tailwind CSS.",
    type: "Internship",
  },
  {
    role: "Java Development Intern",
    organization: "TechnoHacks Solutions Pvt. Ltd.",
    duration: "May 2026 – June 2026",
    description:
      "Practised Java programming through hands-on development tasks involving problem-solving and core programming concepts.",
    type: "Internship",
  },
];

function ExperiencePreview() {
  return (
    <section className="experience-preview">
      <div className="experience-preview-container">
        <div className="section-header">
          <div>
            <p className="section-label">MY JOURNEY</p>
            <h2>
              Experience & <span>Leadership.</span>
            </h2>
            <p className="section-description">
              My professional experiences and contributions.
            </p>
          </div>

          <Link to="/experience" className="view-all-link">
            View all ↗
          </Link>
        </div>

        <div className="experience-list">
          {experiences.map((experience) => (
            <article
              className="experience-card"
              key={experience.role}
            >
              <div className="experience-card-header">
                <div>
                  <span className="experience-type">
                    {experience.type}
                  </span>

                  <h3>{experience.role}</h3>

                  <p className="experience-organization">
                    {experience.organization}
                  </p>
                </div>

                <span className="experience-duration">
                  {experience.duration}
                </span>
              </div>

              <p className="experience-description">
                {experience.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExperiencePreview;
