
import { NavLink } from "react-router-dom";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Skills", path: "/skills" },
  { name: "Experience", path: "/experience" },
  { name: "Achievements", path: "/achievements" },
  { name: "Leadership", path: "/leadership" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar-container">
        {/* Brand */}
        <NavLink to="/" className="navbar-logo">
          AASIF<span>.</span>
        </NavLink>

        {/* Navigation Links */}
        <div className="navbar-links">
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

        {/* Resume */}
        <a
          href="/resume.pdf"
          className="navbar-resume"
          target="_blank"
          rel="noopener noreferrer"
        >
          Resume <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
