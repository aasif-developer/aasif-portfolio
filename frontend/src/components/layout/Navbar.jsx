
import { Link, NavLink, useLocation } from "react-router-dom";

const navLinks = [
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

function handleSamePageClick(event, currentPath, targetPath) {
  if (currentPath === targetPath) {
    event.preventDefault();
    scrollToTop();
  }
}

function Navbar() {
  const { pathname } = useLocation();

  return (
    <header className="navbar">
      <nav className="navbar-container">
        {/* Brand */}
        <Link
          to="/"
          className="navbar-logo"
          onClick={(event) =>
            handleSamePageClick(event, pathname, "/")
          }
        >
          AASIF<span>.</span>
        </Link>

        {/* Main Navigation */}
        <div className="navbar-links">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={(event) =>
                handleSamePageClick(
                  event,
                  pathname,
                  link.path
                )
              }
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="navbar-actions">
          <Link
            to="/contact"
            className="navbar-feedback"
            onClick={(event) =>
              handleSamePageClick(
                event,
                pathname,
                "/contact"
              )
            }
          >
            Feedback
          </Link>

          <NavLink
            to="/resume"
            className="navbar-resume"
            onClick={(event) =>
              handleSamePageClick(
                event,
                pathname,
                "/resume"
              )
            }
          >
            Resume <span aria-hidden="true">↗</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
