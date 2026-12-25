import { Link } from "react-router-dom";
import {
  ArrowRight,
  Boxes,
  Cpu,
  Database,
  GitBranch,
  Network,
} from "lucide-react";
import { skillsData, foundationsData } from "./skillsData";
import SkillBeam from "./SkillBeam";
import "./skills.css";

function getFoundationIcon(title = "") {
  const name = title.toLowerCase();
  if (name.includes("algorithm") || name.includes("data structure")) {
    return GitBranch;
  }
  if (name.includes("object")) return Boxes;
  if (name.includes("database")) return Database;
  if (name.includes("operating")) return Cpu;
  if (name.includes("network")) return Network;
  return Cpu;
}

function Skills() {
  return (
    <main className="skills-page">
      {/* HERO */}
      <section className="skills-hero">
        <div className="skills-hero-panel">
          <span className="skills-eyebrow">MY TECHNICAL EXPERTISE</span>

          <h1>
            What I Know. <span>What I Build.</span>
          </h1>

          <p>
            Exploring technology through hands-on development, from backend
            engineering to interactive frontend experiences.
          </p>
        </div>
      </section>

      {/* INTERACTIVE STACK BEAM SECTION */}
      <section className="skills-section">
        <div className="skills-section-heading">
          <div className="skills-heading-panel">
            <span className="skills-eyebrow">MY DEVELOPMENT STACK</span>
            <h2>Technologies I work with.</h2>
            <p>
              How my languages, frameworks, databases, and tools connect across
              every layer of development.
            </p>
          </div>
        </div>

        {/* Animated Beam Diagrams */}
        <div className="skills-beam-list">
          {skillsData.map((group) => (
            <SkillBeam key={group.id} group={group} />
          ))}
        </div>
      </section>

      {/* COMPUTER SCIENCE FOUNDATIONS */}
      <section className="foundations-section">
        <div className="skills-section-heading">
          <div className="skills-heading-panel">
            <span className="skills-eyebrow">ENGINEERING FUNDAMENTALS</span>
            <h2>Computer Science Foundations.</h2>
            <p>
              Core concepts that support my understanding of software
              development and problem-solving.
            </p>
          </div>
        </div>

        <div className="foundations-grid">
          {foundationsData.map((item) => {
            const Icon = getFoundationIcon(item.title);
            return (
              <article className="foundation-card" key={item.title}>
                <div className="foundation-top">
                  <span className="foundation-icon">
                    <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="skills-cta">
        <div className="skills-cta-panel">
          <span className="skills-eyebrow">NEXT SECTION</span>
          <h2>Ready to see these technologies in action?</h2>
          <p>
            Explore the full-stack applications, backend APIs, and interactive
            interfaces I&apos;ve built with this stack.
          </p>

          <Link to="/projects" className="skills-cta-link">
            <span>View My Projects</span>
            <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Skills;