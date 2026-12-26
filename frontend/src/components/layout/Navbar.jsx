import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import LiquidNavbar, { NimbusIcons } from "../ui/LiquidNavbar";

const navItems = [
  { label: "About", path: "/", icon: NimbusIcons.home, fx: "glow" },
  { label: "Skills", path: "/skills", icon: NimbusIcons.skills, fx: "spin" },
  { label: "Projects", path: "/projects", icon: NimbusIcons.projects, fx: "plane" },
  { label: "Experience", path: "/experience", icon: NimbusIcons.experience, fx: "drop" },
  { label: "Achievements", path: "/achievements", icon: NimbusIcons.achievements, fx: "pop" },
  { label: "Contact", path: "/contact", icon: NimbusIcons.contact, fx: "wave" },
];

function scrollToTop() {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
}

function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const activeIndex = navItems.findIndex((item) => item.path === pathname);

  const handleNavChange = (_index, item) => {
    if (!item?.path) return;
    if (pathname === item.path) {
      scrollToTop();
    } else {
      navigate(item.path);
    }
  };

  const handleSamePageClick = (event, targetPath) => {
    if (pathname === targetPath) {
      event.preventDefault();
      scrollToTop();
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-pill-wrap">
          <LiquidNavbar
            items={navItems}
            active={activeIndex}
            onChange={handleNavChange}
            tone="light"
            sound={false}
          />
        </div>

        <div className="navbar-actions">
          <NavLink
            to="/feedback"
            className={({ isActive }) =>
              isActive ? "navbar-feedback active" : "navbar-feedback"
            }
            onClick={(event) => handleSamePageClick(event, "/feedback")}
          >
            Feedback
          </NavLink>

          <NavLink
            to="/resume"
            className={({ isActive }) =>
              isActive ? "navbar-resume active" : "navbar-resume"
            }
            onClick={(event) => handleSamePageClick(event, "/resume")}
          >
            Resume <span aria-hidden="true">↗</span>
          </NavLink>
        </div>
      </div>
    </header>
  );
}

export default Navbar;