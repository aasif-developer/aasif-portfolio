
import Button from "../../../components/ui/Button";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-greeting">
            Hello, I'm
          </p>

          <h1>
            Mohammed <span>Aasif</span>
          </h1>

          <h2>
            Full Stack Developer
          </h2>

          <p className="hero-description">
            I build responsive web applications and practical
            digital solutions with a focus on clean code,
            problem-solving, and user experience.
          </p>

          <div className="hero-actions">
            <Button href="/projects">
              View Projects <span>↗</span>
            </Button>

            <Button href="/resume.pdf" variant="secondary">
              Download Resume ↓
            </Button>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/aasif-developer"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/mohammed-aasif-dev"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-placeholder">
            <span>MA</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
