
import { Link, useLocation } from "react-router-dom";

const footerLinks = [
  { name: "About", path: "/" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Experience", path: "/experience" },
  { name: "Achievements", path: "/achievements" },
  { name: "Contact", path: "/contact" },
];

function scrollToTop() {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
}

function Footer() {
  const currentYear = new Date().getFullYear();
  const { pathname } = useLocation();

  const handleLinkClick = (event, targetPath) => {
    if (pathname === targetPath) {
      event.preventDefault();
      scrollToTop();
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <Link
              to="/"
              className="footer-logo"
              onClick={(event) =>
                handleLinkClick(event, "/")
              }
            >
              AASIF<span>.</span>
            </Link>

            <p>
              Building meaningful digital experiences through
              clean code and creative problem-solving.
            </p>
          </div>

          {/* Navigation */}
          <div className="footer-navigation">
            <h3>Quick Links</h3>

            <div className="footer-links">
              {footerLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={(event) =>
                    handleLinkClick(event, link.path)
                  }
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Social Links */}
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

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>
            © {currentYear} Mohammed Aasif. All rights reserved.
          </p>

          <p>Designed & Developed with care.</p>
        </div>6
      </div>
    </footer>
  );
}

export default Footer;
