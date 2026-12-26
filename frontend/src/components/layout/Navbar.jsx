import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import LiquidNavbar, { NimbusIcons } from "../ui/LiquidNavbar";
import StarBorder from "../ui/StarBorder";

const navItems = [
  { label: "About", path: "/", icon: NimbusIcons.home, fx: "glow" },
  { label: "Skills", path: "/skills", icon: NimbusIcons.skills, fx: "spin" },
  { label: "Projects", path: "/projects", icon: NimbusIcons.projects, fx: "plane" },
  { label: "Experience", path: "/experience", icon: NimbusIcons.experience, fx: "drop" },
  { label: "Achievements", path: "/achievements", icon: NimbusIcons.achievements, fx: "pop" },
  { label: "Contact", path: "/contact", icon: NimbusIcons.contact, fx: "wave" },
];

function scrollToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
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
          <StarBorder
            as={Link}
            to="/feedback"
            color="#fff6d8"
            trailColor="#8f6f33"
            backgroundColor="linear-gradient(135deg, #f3cf8a 0%, #d4b06a 50%, #b8955a 100%)"
            textColor="#2a2113"
            borderColor="rgba(143, 111, 51, 0.6)"
            duration={5}
            direction="clockwise"
            stars={2}
            trailLength={0.8}
            thickness={2}
            radius={999}
            glow={0.5}
            hover="brighten"
            sparkle
            clickPulse
            theme="light"
            className="navbar-resume nav-fb"
            onClick={(event) => handleSamePageClick(event, "/feedback")}
          >
            Feedback
          </StarBorder>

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