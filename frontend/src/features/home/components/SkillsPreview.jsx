
const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Java", "JavaScript", "Python", "SQL"],
  },
  {
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS", "Vite"],
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "Spring Boot", "REST APIs"],
  },
  {
    title: "Databases",
    skills: ["MySQL", "MongoDB", "PostgreSQL", "Supabase"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Vercel"],
  },
];

function SkillsPreview() {
  return (
    <section className="skills-preview">
      <div className="skills-preview-container">
        <div className="skills-header">
          <p className="section-label">WHAT I WORK WITH</p>

          <h2>
            Technical <span>Skills.</span>
          </h2>

          <p className="section-description">
            Technologies and tools I use to build applications
            and solve problems.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <article className="skill-card" key={category.title}>
              <h3>{category.title}</h3>

              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsPreview;
