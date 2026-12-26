import { forwardRef, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const footerLinks = [
  { name: "About", path: "/" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Experience", path: "/experience" },
  { name: "Achievements", path: "/achievements" },
  { name: "Contact", path: "/contact" },
];

const marqueeItems = [
  "Full Stack Developer",
  "Java & Spring Boot",
  "React & Modern UI",
  "REST APIs & SQL",
  "Clean Architecture",
  "Problem Solver",
];

function scrollToTop() {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
}

/* =========================================
   CLEAN WHITE + SHINING GOLD FOOTER CSS
========================================= */

const FOOTER_STYLES = `
.cf-curtain {
  --cf-height: clamp(415px, 56svh, 465px);
  --cf-ink: #26221b;
  --cf-muted: #5f594b;
  --cf-gold: #b8955a;
  --cf-gold-dark: #8f6f33;
  --cf-gold-light: #d4b87a;

  position: relative;
  z-index: 2;
  width: 100%;
  height: var(--cf-height);
  margin-top: auto;
  border-top: 1px solid rgba(184, 149, 90, 0.45);
  box-shadow: 0 -12px 32px -16px rgba(60, 48, 25, 0.18);
  clip-path: polygon(0% 0, 100% 0%, 100% 100%, 0 100%);
  -webkit-clip-path: polygon(0% 0, 100% 0%, 100% 100%, 0 100%);
}

.cf-fixed {
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  height: var(--cf-height);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  background: #ffffff;
  color: var(--cf-ink);
  font-family: var(--sans, system-ui, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
}

/* Pause looping animations while footer is off-screen (0% idle GPU) */
.cf-curtain[data-visible="false"] .cf-aurora,
.cf-curtain[data-visible="false"] .cf-grid-sheen,
.cf-curtain[data-visible="false"] .cf-marquee-track {
  animation-play-state: paused;
}

/* Subtle Center Glow on White */
.cf-aurora {
  position: absolute;
  left: 50%;
  top: 50%;
  width: min(920px, 110vw);
  height: 110%;
  transform: translate(-50%, -50%);
  background: radial-gradient(
    ellipse at center,
    rgba(212, 184, 122, 0.1) 0%,
    transparent 65%
  );
  pointer-events: none;
  z-index: 0;
  animation: cf-breathe 7s ease-in-out infinite alternate;
}

@keyframes cf-breathe {
  0% { transform: translate(-50%, -50%) scale(0.96); opacity: 0.72; }
  100% { transform: translate(-50%, -50%) scale(1.06); opacity: 1; }
}

/* Soft Gold Grid + Metallic Shine Sweep */
.cf-grid {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-size: 46px 46px;
  background-image:
    linear-gradient(to right, rgba(184, 149, 90, 0.13) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(184, 149, 90, 0.13) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.3), #000 20%, #000 82%, rgba(0, 0, 0, 0.4));
  -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.3), #000 20%, #000 82%, rgba(0, 0, 0, 0.4));
}

.cf-grid-sheen {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-size: 46px 46px;
  background-image:
    linear-gradient(to right, rgba(201, 164, 92, 0.48) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(201, 164, 92, 0.48) 1px, transparent 1px);
  mask-image: linear-gradient(115deg, transparent 36%, #000 50%, transparent 64%);
  -webkit-mask-image: linear-gradient(115deg, transparent 36%, #000 50%, transparent 64%);
  mask-size: 240% 100%;
  -webkit-mask-size: 240% 100%;
  animation: cf-grid-glint 6.5s ease-in-out infinite;
}

@keyframes cf-grid-glint {
  0% { mask-position: 130% 0; -webkit-mask-position: 130% 0; }
  100% { mask-position: -130% 0; -webkit-mask-position: -130% 0; }
}

/* Styled Metallic Ribbon Marquee with Pill Badges */
.cf-marquee {
  position: absolute;
  top: 16px;
  left: -4%;
  width: 108%;
  overflow: hidden;
  border-top: 1px solid rgba(154, 118, 56, 0.48);
  border-bottom: 1px solid rgba(154, 118, 56, 0.48);
  background: linear-gradient(
    90deg,
    rgba(244, 232, 204, 0.88) 0%,
    rgba(255, 251, 241, 0.94) 50%,
    rgba(244, 232, 204, 0.88) 100%
  );
  padding: 9px 0;
  z-index: 10;
  transform: rotate(-1.1deg);
  box-shadow:
    0 10px 24px -14px rgba(90, 68, 28, 0.32),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
}

.cf-marquee-track {
  display: flex;
  width: max-content;
  will-change: transform;
  animation: cf-scroll-marquee 30s linear infinite;
}

.cf-marquee-group {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 8px;
  white-space: nowrap;
}

.cf-marquee-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 14px;
  border-radius: 999px;
  border: 1px solid rgba(154, 118, 56, 0.46);
  background: linear-gradient(135deg, #ffffff 0%, #f9f1de 100%);
  color: #3a3122;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  box-shadow:
    0 3px 10px -4px rgba(120, 92, 38, 0.28),
    inset 0 1px 0 #ffffff;
}

.cf-marquee-chip::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: linear-gradient(135deg, #d4b87a, #8f6f33);
  box-shadow: 0 0 6px rgba(184, 149, 90, 0.8);
  flex-shrink: 0;
}

.cf-marquee-star {
  color: #9e7732;
  font-size: 12px;
  text-shadow: 0 0 8px rgba(212, 184, 122, 0.8);
}

@keyframes cf-scroll-marquee {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-50%, 0, 0); }
}

/* Main Center Stage (Mobile-first: preserves your exact mobile layout) */
.cf-center {
  position: relative;
  z-index: 10;
  flex: 1;
  width: 100%;
  margin: 0 auto;
  padding: 58px 14px 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.cf-heading {
  margin: 0 0 14px;
  text-align: center;
  font-size: clamp(1.65rem, 7.6vw, 2.2rem);
  font-weight: 900;
  line-height: 1.06;
  letter-spacing: -0.04em;
  background: linear-gradient(180deg, #26221b 0%, #5b4725 60%, #b8955a 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.cf-pills-stack {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 13px;
  width: 100%;
}

.cf-divider {
  display: none;
}

.cf-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  width: 100%;
}

.cf-group-label {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  color: var(--cf-gold-dark);
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.cf-group-label::before,
.cf-group-label::after {
  content: "";
  width: 18px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(184, 149, 90, 0.7), transparent);
}

.cf-pills-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 7px;
  width: 100%;
}

/* Frosted Ivory & Champagne Magnetic Pills */
.cf-pill {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 999px;
  text-decoration: none;
  cursor: pointer;
  font-family: inherit;
  border: 1px solid rgba(154, 118, 56, 0.42);
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.96) 0%, rgba(250, 245, 234, 0.88) 100%);
  color: var(--cf-ink);
  box-shadow:
    0 8px 20px -10px rgba(90, 68, 28, 0.24),
    inset 0 1px 1px rgba(255, 255, 255, 0.96);
  transition:
    background 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease,
    box-shadow 0.25s ease;
}

.cf-pill:hover {
  background: #ffffff;
  border-color: var(--cf-gold-dark);
  color: var(--cf-gold-dark);
  box-shadow:
    0 12px 24px -10px rgba(143, 111, 51, 0.34),
    inset 0 1px 1px #ffffff;
}

.cf-pill:focus-visible {
  outline: 2px solid var(--cf-gold);
  outline-offset: 3px;
}

.cf-pill-primary {
  padding: 8.5px 14px;
  font-size: 11.5px;
  font-weight: 700;
  gap: 6px;
}

.cf-pill-primary svg {
  width: 14px;
  height: 14px;
  color: var(--cf-gold-dark);
  flex-shrink: 0;
}

.cf-pill-gold {
  border-color: rgba(154, 118, 56, 0.85);
  background: linear-gradient(135deg, #d4b87a 0%, #b8955a 100%);
  color: #26221b;
  box-shadow:
    0 10px 24px -10px rgba(143, 111, 51, 0.45),
    inset 0 1px 1px rgba(255, 255, 255, 0.65);
}

.cf-pill-gold svg {
  color: #26221b;
}

.cf-pill-gold:hover {
  background: linear-gradient(135deg, #e0c68c 0%, #c9a45c 100%);
  border-color: #d4b87a;
  color: #1c1812;
}

.cf-pill-secondary {
  padding: 6px 11px;
  font-size: 11px;
  font-weight: 600;
  color: var(--cf-muted);
}

.cf-pill-secondary.is-active {
  border-color: var(--cf-gold-dark);
  background: #ffffff;
  color: var(--cf-gold-dark);
}

/* Minimal Bottom Bar (Back to Top only) */
.cf-bottom {
  position: relative;
  z-index: 20;
  width: 100%;
  max-width: var(--container-width, 1200px);
  margin: 0 auto;
  padding: 4px 16px 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cf-top-btn {
  padding: 7px 14px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--cf-ink);
}

.cf-top-btn svg {
  width: 14px;
  height: 14px;
  color: var(--cf-gold-dark);
  transition: transform 0.25s ease;
}

.cf-top-btn:hover svg {
  transform: translateY(-2px);
}

/* Mobile-only grid/marquee tweaks (matches previous mobile view exactly) */
@media (max-width: 768px) {
  .cf-grid,
  .cf-grid-sheen {
    background-size: 36px 36px;
  }

  .cf-marquee {
    top: 12px;
    padding: 7px 0;
  }

  .cf-marquee-group {
    gap: 12px;
  }

  .cf-marquee-chip {
    padding: 4px 11px;
    font-size: 9.5px;
    letter-spacing: 0.12em;
    gap: 6px;
  }
}

/* =========================================
   DESKTOP ONLY: 2-Column Split Layout
   Left: Vertical Quick Links pills (2x3)
   Right: Horizontal Connect With Me pills
========================================= */
@media (min-width: 769px) {
  .cf-curtain {
    --cf-height: clamp(370px, 46svh, 415px);
  }

  .cf-center {
    max-width: var(--container-width, 1200px);
    padding: 80px 24px 6px;
  }

  .cf-heading {
    margin: 0 0 22px;
    font-size: clamp(2rem, 4vw, 3.15rem);
  }

  .cf-pills-stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 1px minmax(0, 1fr);
    align-items: stretch;
    gap: 0 24px;
  }

  .cf-divider {
    display: block;
    width: 1px;
    align-self: stretch;
    background: linear-gradient(
      180deg,
      transparent 0%,
      rgba(184, 149, 90, 0.45) 18%,
      rgba(184, 149, 90, 0.45) 82%,
      transparent 100%
    );
  }

  .cf-group {
    align-items: center;
    gap: 14px;
  }

  .cf-group-label {
    padding: 5px 16px;
    border-radius: 999px;
    border: 1px solid rgba(184, 149, 90, 0.34);
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.78) 0%,
      rgba(248, 239, 219, 0.45) 100%
    );
    backdrop-filter: blur(10px) saturate(135%);
    -webkit-backdrop-filter: blur(10px) saturate(135%);
    box-shadow:
      0 6px 16px -8px rgba(90, 68, 28, 0.18),
      inset 0 1px 1px rgba(255, 255, 255, 0.96);
    font-size: 10.5px;
    letter-spacing: 0.22em;
  }

  .cf-group-label::before,
  .cf-group-label::after {
    width: 12px;
  }

  /* Left: 2 vertical columns of 3 frosted glass magnetic pills */
  .cf-group-links .cf-pills-row {
    display: grid;
    grid-auto-flow: column;
    grid-template-rows: repeat(3, auto);
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px 12px;
  }

  .cf-group-links .cf-pill-secondary {
    isolation: isolate;
    overflow: hidden;
    width: 100%;
    justify-content: center;
    text-align: center;
    padding: 9px 16px;
    font-size: 12.5px;
    font-weight: 700;
    line-height: 1.3;
    color: #26221b;
    border: 1px solid rgba(154, 118, 56, 0.52);
    background: linear-gradient(
      135deg,
      rgba(222, 198, 142, 0.58) 0%,
      rgba(204, 173, 112, 0.46) 100%
    );
    backdrop-filter: blur(10px) saturate(135%);
    -webkit-backdrop-filter: blur(10px) saturate(135%);
    box-shadow:
      0 8px 20px -10px rgba(143, 111, 51, 0.28),
      inset 0 1px 1px rgba(255, 252, 240, 0.78),
      inset 0 -1px 2px rgba(143, 111, 51, 0.14);
  }

  /* Soft glass sheen sweep on hover */
  .cf-group-links .cf-pill-secondary::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background: linear-gradient(
      115deg,
      transparent 24%,
      rgba(255, 252, 240, 0.65) 50%,
      transparent 76%
    );
    transform: translateX(-140%);
    transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .cf-group-links .cf-pill-secondary:hover {
    background: linear-gradient(
      135deg,
      rgba(224, 198, 140, 0.78) 0%,
      rgba(196, 162, 98, 0.64) 100%
    );
    border-color: rgba(154, 118, 56, 0.78);
    color: #1c1812;
    box-shadow:
      0 10px 22px -10px rgba(143, 111, 51, 0.36),
      inset 0 1px 1px rgba(255, 252, 240, 0.85);
  }

  .cf-group-links .cf-pill-secondary:hover::before {
    transform: translateX(140%);
  }

  .cf-group-links .cf-pill-secondary.is-active {
    background: linear-gradient(
      135deg,
      rgba(218, 190, 128, 0.84) 0%,
      rgba(190, 155, 92, 0.72) 100%
    );
    border-color: rgba(143, 111, 51, 0.85);
    color: #1c1812;
    box-shadow:
      0 10px 22px -10px rgba(143, 111, 51, 0.38),
      inset 0 1px 1px rgba(255, 252, 240, 0.75);
  }

  /* Right: Centered Horizontal Connect With Me pills */
  .cf-group-connect .cf-pills-row {
    justify-content: center;
    align-items: center;
    gap: 10px;
    margin: auto 0;
  }

  .cf-pill-primary {
    padding: 12px 20px;
    font-size: 13px;
    gap: 8px;
    white-space: nowrap;
  }

  .cf-pill-primary svg {
    width: 16px;
    height: 16px;
  }

  .cf-bottom {
    justify-content: flex-end;
    padding: 4px 28px 16px;
  }

  .cf-top-btn {
    padding: 8px 16px;
    font-size: 11.5px;
  }
}

/* Wide desktop: generous spacing + all 4 Connect pills on one row */
@media (min-width: 1100px) {
  .cf-center {
    padding: 82px 32px 6px;
  }

  .cf-pills-stack {
    grid-template-columns: minmax(0, 0.9fr) 1px minmax(0, 1.25fr);
    gap: 0 40px;
  }

  .cf-group-links .cf-pills-row {
    gap: 10px 14px;
  }

  .cf-group-links .cf-pill-secondary {
    padding: 10px 18px;
  }
  .cf-group-connect .cf-pills-row {
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
  }

  .cf-group-connect .cf-pill-primary {
    padding: 10px 15px;
    font-size: 12.5px;
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .cf-aurora,
  .cf-grid-sheen,
  .cf-marquee-track {
    animation: none !important;
  }
}
`;

/* =========================================
   MAGNETIC PILL PRIMITIVE (Desktop Only)
========================================= */

const MagneticPill = forwardRef(function MagneticPill(
  { className = "", children, as: Component = "button", ...props },
  forwardedRef
) {
  const localRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    if (
      window.matchMedia?.("(pointer: coarse)").matches ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const element = localRef.current;
    if (!element) return undefined;

    const ctx = gsap.context(() => {
      const handleMouseMove = (e) => {
        const rect = element.getBoundingClientRect();
        const x = Math.max(-4, Math.min(4, (e.clientX - rect.left - rect.width / 2) * 0.08));
        const y = Math.max(-3, Math.min(3, (e.clientY - rect.top - rect.height / 2) * 0.12));

        gsap.to(element, {
          x,
          y,
          scale: 1.02,
          ease: "power2.out",
          duration: 0.25,
        });
      };

      const handleMouseLeave = () => {
        gsap.to(element, {
          x: 0,
          y: 0,
          scale: 1,
          ease: "power2.out",
          duration: 0.28,
        });
      };

      element.addEventListener("mousemove", handleMouseMove);
      element.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        element.removeEventListener("mousemove", handleMouseMove);
        element.removeEventListener("mouseleave", handleMouseLeave);
      };
    }, element);

    return () => ctx.revert();
  }, []);

  return (
    <Component
      ref={(node) => {
        localRef.current = node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
});

function MarqueeGroup() {
  return (
    <div className="cf-marquee-group" aria-hidden="true">
      {marqueeItems.map((label) => (
        <span
          key={label}
          style={{ display: "inline-flex", alignItems: "center", gap: "16px" }}
        >
          <span className="cf-marquee-chip">{label}</span>
          <span className="cf-marquee-star">✦</span>
        </span>
      ))}
    </div>
  );
}

/* =========================================
   COMPACT CURTAIN-REVEAL FOOTER
========================================= */

function Footer() {
  const { pathname } = useLocation();

  const wrapperRef = useRef(null);
  const headingRef = useRef(null);
  const linksRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Pause CSS animations while footer is outside the viewport
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;

    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: "120px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Fast, smooth scroll-linked reveal that completes right as the footer lands
  useEffect(() => {
    if (typeof window === "undefined" || !wrapperRef.current) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        [headingRef.current, linksRef.current],
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 94%",
            end: "bottom 96%",
            scrub: 0.3,
          },
        }
      );
    }, wrapperRef);

    let rafId = 0;
    const scheduleRefresh = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        ScrollTrigger.refresh(true);
      });
    };

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleRefresh)
        : null;
    if (ro) ro.observe(document.body);
    const settleTimer = window.setTimeout(scheduleRefresh, 300);

    return () => {
      window.clearTimeout(settleTimer);
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      ctx.revert();
    };
  }, [pathname]);

  const handleLinkClick = (event, targetPath) => {
    if (pathname === targetPath) {
      event.preventDefault();
      scrollToTop();
    }
  };
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: FOOTER_STYLES }} />

      <div
        ref={wrapperRef}
        className="footer cf-curtain"
        data-visible={String(isVisible)}
      >
        <footer className="cf-fixed" aria-label="Site footer">
          {/* Ambient Champagne Glow & Shining Architectural Grid */}
          <div className="cf-aurora" aria-hidden="true" />
          <div className="cf-grid" aria-hidden="true" />
          <div className="cf-grid-sheen" aria-hidden="true" />

          {/* 1. Diagonal Styled Marquee Ribbon */}
          <div className="cf-marquee" aria-hidden="true">
            <div className="cf-marquee-track">
              <MarqueeGroup />
              <MarqueeGroup />
            </div>
          </div>

          {/* 2. Main Center Stage */}
          <div className="cf-center">
            <h2 ref={headingRef} className="cf-heading">
              Let&apos;s build together.
            </h2>

            <div ref={linksRef} className="cf-pills-stack">
              {/* Quick Links */}
              <div className="cf-group cf-group-links">
                <p className="cf-group-label">Quick Links</p>
                <div className="cf-pills-row">
                  {footerLinks.map((link) => (
                    <MagneticPill
                      key={link.path}
                      as={Link}
                      to={link.path}
                      onClick={(event) => handleLinkClick(event, link.path)}
                      className={`cf-pill cf-pill-secondary${
                        pathname === link.path ? " is-active" : ""
                      }`}
                    >
                      {link.name}
                    </MagneticPill>
                  ))}
                </div>
              </div>

              {/* Subtle Champagne Divider (Desktop only) */}
              <div className="cf-divider" aria-hidden="true" />

              {/* Connect With Me */}
              <div className="cf-group cf-group-connect">
                <p className="cf-group-label">Connect With Me</p>
                <div className="cf-pills-row">
                  <MagneticPill
                    as="a"
                    href="https://github.com/aasif-developer"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cf-pill cf-pill-primary"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.42.36.79 1.07.79 2.15v3.19c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
                    </svg>
                    GitHub
                  </MagneticPill>

                  <MagneticPill
                    as="a"
                    href="https://www.linkedin.com/in/mohammed-aasif-dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cf-pill cf-pill-primary"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-1.01 1.84-2.08 3.79-2.08C21.72 8.56 22 11.22 22 14.68V21h-4v-5.6c0-1.34-.03-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21h-4V9Z" />
                    </svg>
                    LinkedIn
                  </MagneticPill>

                  <MagneticPill
                    as="a"
                    href="mailto:aasifmmd12345@gmail.com"
                    className="cf-pill cf-pill-primary"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                    Email Me
                  </MagneticPill>

                  <MagneticPill
                    as={Link}
                    to="/resume"
                    onClick={(event) => handleLinkClick(event, "/resume")}
                    className="cf-pill cf-pill-primary cf-pill-gold"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                    Resume ↗
                  </MagneticPill>

                  <MagneticPill
                    as={Link}
                    to="/feedback"
                    onClick={(event) => handleLinkClick(event, "/feedback")}
                    className={`cf-pill cf-pill-primary${
                      pathname === "/feedback" ? " is-active" : ""
                    }`}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    Feedback
                  </MagneticPill>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Minimal Bottom Bar */}
          <div className="cf-bottom">
            <MagneticPill
              as="button"
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="cf-pill cf-top-btn"
            >
              <span>Back to top</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 10l7-7 7 7" />
                <path d="M12 3v18" />
              </svg>
            </MagneticPill>
          </div>
        </footer>
      </div>
    </>
  );
}

export default Footer;