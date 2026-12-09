
import { Link } from "react-router-dom";
import Button from "../../../components/ui/Button";

function ContactCTA() {
  return (
    <section className="contact-cta">
      <div className="contact-cta-container">
        <p className="section-label">HAVE A PROJECT IN MIND?</p>

        <h2>
          Let's Build Something <span>Meaningful.</span>
        </h2>

        <p className="contact-cta-description">
          I'm always interested in discussing new opportunities,
          collaborating on projects, and connecting with people
          who are passionate about technology.
        </p>

        <div className="contact-cta-actions">
          <Button href="mailto:your-email@example.com">
            Get In Touch ↗
          </Button>

          <Button href="https://github.com/aasif-developer" variant="secondary">
            Explore GitHub ↗
          </Button>
        </div>

        <p className="contact-cta-note">
          Open to opportunities and collaborations.
        </p>

        <Link to="/contact" className="contact-cta-link">
          Visit Contact Page →
        </Link>
      </div>
    </section>
  );
}

export default ContactCTA;
