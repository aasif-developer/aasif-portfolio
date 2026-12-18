
import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Experience", path: "/experience" },
  { name: "Achievements", path: "/achievements" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar-container">
        {/* Brand */}
        <NavLink to="/" end className="navbar-logo">
          AASIF<span>.</span>
        </NavLink>

        {/* Main Navigation */}
        <div className="navbar-links">
          <Link to="/#about" className="nav-link">
            About
          </Link>

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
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
          <Link to="/contact" className="navbar-feedback">
            Feedback
          </Link>

          <NavLink to="/resume" className="navbar-resume">
            Resume <span aria-hidden="true">↗</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
