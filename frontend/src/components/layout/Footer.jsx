
import { Link } from "react-router-dom";

const footerLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Skills", path: "/skills" },
  { name: "Experience", path: "/experience" },
  { name: "Achievements", path: "/achievements" },
  { name: "Leadership", path: "/leadership" },
  { name: "Contact", path: "/contact" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              AASIF<span>.</span>
            </Link>

            <p>
              Building meaningful digital experiences through
              clean code and creative problem-solving.
            </p>
          </div>

          <div className="footer-navigation">
            <h3>Quick Links</h3>

            <div className="footer-links">
              {footerLinks.map((link) => (
                <Link key={link.path} to={link.path}>
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-social">
            <h3>Connect</h3>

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

            <a href="mailto:aasifmmd12345@gmail.com">
              Email ↗
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Mohammed Aasif. All rights reserved.
          </p>
          <p>Designed & Developed with care.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
