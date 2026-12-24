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
   CINEMATIC OBSIDIAN + CHAMPAGNE GOLD CSS
========================================= */

const FOOTER_STYLES = `
.cf-curtain {
  --cf-height: clamp(640px, 100svh, 920px);
  --cf-bg: #14120f;
  --cf-bg-deep: #0e0c0a;
  --cf-fg: #fdfaf2;
  --cf-muted: rgba(242, 232, 210, 0.64);
  --cf-gold: #d4b87a;
  --cf-gold-strong: #c9a45c;
  --cf-gold-soft: rgba(212, 184, 122, 0.28);
  --cf-border: rgba(212, 184, 122, 0.18);

  position: relative;
  z-index: 2;
  width: 100%;
  height: var(--cf-height);
  margin-top: auto;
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
  background: radial-gradient(circle at 50% 0%, #221d16 0%, var(--cf-bg) 52%, var(--cf-bg-deep) 100%);
  color: var(--cf-fg);
  font-family: var(--sans, system-ui, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
}

/* Pause looping animations while footer is off-screen (0% idle GPU) */
.cf-curtain[data-visible="false"] .cf-aurora,
.cf-curtain[data-visible="false"] .cf-marquee-track,
.cf-curtain[data-visible="false"] .cf-heart {
  animation-play-state: paused;
}

/* Soft Champagne Aurora (gradient-feathered, no heavy GPU blur) */
.cf-aurora {
  position: absolute;
  left: 50%;
  top: 48%;
  width: min(1100px, 120vw);
  height: 75vh;
  transform: translate(-50%, -50%);
  background: radial-gradient(
    ellipse at center,
    rgba(201, 164, 92, 0.2) 0%,
    rgba(184, 149, 90, 0.08) 36%,
    transparent 70%
  );
  pointer-events: none;
  z-index: 0;
  animation: cf-breathe 8s ease-in-out infinite alternate;
}

@keyframes cf-breathe {
  0% { transform: translate(-50%, -50%) scale(0.96); opacity: 0.65; }
  100% { transform: translate(-50%, -50%) scale(1.08); opacity: 1; }
}

/* Subtle Architectural Grid */
.cf-grid {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-size: 56px 56px;
  background-image:
    linear-gradient(to right, rgba(212, 184, 122, 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(212, 184, 122, 0.05) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, #000 26%, #000 74%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 26%, #000 74%, transparent);
}

/* Giant Watermark Text */
.cf-giant {
  position: absolute;
  bottom: -4vh;
  left: 50%;
  transform: translateX(-50%);
  z-index: 0;
  pointer-events: none;
  user-select: none;
  white-space: nowrap;
  font-size: clamp(130px, 25vw, 360px);
  line-height: 0.78;
  font-weight: 900;
  letter-spacing: -0.05em;
  color: transparent;
  -webkit-text-stroke: 1px rgba(212, 184, 122, 0.14);
  background: linear-gradient(180deg, rgba(212, 184, 122, 0.16) 0%, transparent 66%);
  -webkit-background-clip: text;
  background-clip: text;
}

/* Diagonal Sleek Marquee (sits cleanly below floating navbar) */
.cf-marquee {
  position: absolute;
  top: 84px;
  left: -5%;
  width: 110%;
  overflow: hidden;
  border-top: 1px solid rgba(212, 184, 122, 0.24);
  border-bottom: 1px solid rgba(212, 184, 122, 0.24);
  background: rgba(20, 18, 15, 0.72);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  padding: 13px 0;
  z-index: 10;
  transform: rotate(-1.8deg);
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.45);
}

.cf-marquee-track {
  display: flex;
  width: max-content;
  will-change: transform;
  animation: cf-scroll-marquee 34s linear infinite;
}

.cf-marquee-group {
  display: flex;
  align-items: center;
  gap: 36px;
  padding: 0 18px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--cf-muted);
  white-space: nowrap;
}

.cf-marquee-star {
  color: var(--cf-gold);
  opacity: 0.8;
}

@keyframes cf-scroll-marquee {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-50%, 0, 0); }
}

/* Main Center Stage */
.cf-center {
  position: relative;
  z-index: 10;
  flex: 1;
  width: 100%;
  max-width: 980px;
  margin: 0 auto;
  padding: 136px 24px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.cf-heading {
  margin: 0 0 36px;
  text-align: center;
  font-size: clamp(2.4rem, 7vw, 5.4rem);
  font-weight: 900;
  line-height: 1.04;
  letter-spacing: -0.04em;
  background: linear-gradient(180deg, #fffdf8 0%, #e7d19f 58%, #9f7c3b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 6px 24px rgba(201, 164, 92, 0.18));
}

.cf-pills-stack {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  width: 100%;
}

.cf-pills-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  width: 100%;
}

/* Glass Magnetic Pills */
.cf-pill {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-radius: 999px;
  text-decoration: none;
  cursor: pointer;
  font-family: inherit;
  border: 1px solid rgba(212, 184, 122, 0.24);
  background: linear-gradient(145deg, rgba(255, 249, 235, 0.08) 0%, rgba(255, 249, 235, 0.02) 100%);
  color: var(--cf-fg);
  box-shadow:
    0 12px 28px -10px rgba(0, 0, 0, 0.65),
    inset 0 1px 1px rgba(255, 248, 230, 0.22),
    inset 0 -1px 2px rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition:
    background 0.3s ease,
    border-color 0.3s ease,
    color 0.3s ease,
    box-shadow 0.3s ease;
}

.cf-pill:hover {
  background: linear-gradient(145deg, rgba(212, 184, 122, 0.2) 0%, rgba(212, 184, 122, 0.06) 100%);
  border-color: rgba(212, 184, 122, 0.62);
  color: #fffdf8;
  box-shadow:
    0 18px 34px -10px rgba(0, 0, 0, 0.8),
    0 0 22px -6px rgba(212, 184, 122, 0.32),
    inset 0 1px 1px rgba(255, 248, 230, 0.38);
}

.cf-pill:focus-visible {
  outline: 2px solid var(--cf-gold);
  outline-offset: 3px;
}

.cf-pill-primary {
  padding: 15px 28px;
  font-size: 14px;
  font-weight: 700;
}

.cf-pill-primary svg {
  width: 18px;
  height: 18px;
  color: var(--cf-gold);
  flex-shrink: 0;
}

.cf-pill-gold {
  border-color: rgba(212, 184, 122, 0.72);
  background: linear-gradient(135deg, #d4b87a 0%, #b8955a 100%);
  color: #1c1812;
  box-shadow:
    0 14px 30px -10px rgba(201, 164, 92, 0.45),
    inset 0 1px 1px rgba(255, 255, 255, 0.6);
}

.cf-pill-gold svg {
  color: #1c1812;
}

.cf-pill-gold:hover {
  background: linear-gradient(135deg, #e5cb90 0%, #c9a45c 100%);
  border-color: #f2dc96;
  color: #14110c;
}

.cf-pill-secondary {
  padding: 10px 20px;
  font-size: 13px;
  font-weight: 600;
  color: var(--cf-muted);
}

.cf-pill-secondary.is-active {
  border-color: rgba(212, 184, 122, 0.52);
  color: var(--cf-gold);
}

/* Bottom Bar */
.cf-bottom {
  position: relative;
  z-index: 20;
  width: 100%;
  max-width: var(--container-width, 1200px);
  margin: 0 auto;
  padding: 12px 32px 26px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.cf-copy {
  color: var(--cf-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.cf-credit {
  padding: 10px 20px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--cf-muted);
  cursor: default;
}

.cf-credit strong {
  color: var(--cf-fg);
  font-weight: 800;
  letter-spacing: 0.02em;
  text-transform: none;
  margin-left: 2px;
}

.cf-heart {
  display: inline-block;
  color: #e25555;
  font-size: 14px;
  animation: cf-heartbeat 2s cubic-bezier(0.25, 1, 0.5, 1) infinite;
}

@keyframes cf-heartbeat {
  0%, 100% { transform: scale(1); }
  15%, 45% { transform: scale(1.24); }
  30% { transform: scale(1); }
}

.cf-top-btn {
  width: 46px;
  height: 46px;
  padding: 0;
  color: var(--cf-gold);
}

.cf-top-btn svg {
  width: 18px;
  height: 18px;
  transition: transform 0.25s ease;
}

.cf-top-btn:hover svg {
  transform: translateY(-3px);
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .cf-curtain {
    --cf-height: 100svh;
  }

  .cf-marquee {
    top: 104px;
    padding: 9px 0;
  }

  .cf-marquee-group {
    gap: 22px;
    font-size: 10px;
    letter-spacing: 0.2em;
  }

  .cf-center {
    padding: 148px 16px 12px;
  }

  .cf-heading {
    margin-bottom: 22px;
    font-size: clamp(2rem, 9.5vw, 3rem);
  }

  .cf-pills-stack {
    gap: 12px;
  }

  .cf-pills-row {
    gap: 8px;
  }

  .cf-pill {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    background: linear-gradient(145deg, rgba(255, 249, 235, 0.1) 0%, rgba(255, 249, 235, 0.04) 100%);
  }

  .cf-pill-gold {
    background: linear-gradient(135deg, #d4b87a 0%, #b8955a 100%);
  }

  .cf-pill-primary {
    padding: 11px 18px;
    font-size: 12.5px;
    gap: 7px;
  }

  .cf-pill-primary svg {
    width: 15px;
    height: 15px;
  }

  .cf-pill-secondary {
    padding: 8px 13px;
    font-size: 11.5px;
  }

  .cf-bottom {
    flex-direction: column;
    padding: 8px 16px 18px;
    gap: 10px;
    text-align: center;
  }

  .cf-credit {
    order: 1;
    padding: 8px 14px;
    font-size: 10px;
  }

  .cf-copy {
    order: 2;
    font-size: 10px;
  }

  .cf-top-btn {
    order: 3;
    width: 40px;
    height: 40px;
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  .cf-aurora,
  .cf-marquee-track,
  .cf-heart {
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
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(element, {
          x: x * 0.34,
          y: y * 0.34,
          scale: 1.04,
          ease: "power2.out",
          duration: 0.35,
        });
      };

      const handleMouseLeave = () => {
        gsap.to(element, {
          x: 0,
          y: 0,
          scale: 1,
          ease: "elastic.out(1, 0.35)",
          duration: 1.0,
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
        <span key={label} style={{ display: "inline-flex", alignItems: "center", gap: "36px" }}>
          <span>{label}</span>
          <span className="cf-marquee-star">✦</span>
        </span>
      ))}
    </div>
  );
}

/* =========================================
   CINEMATIC CURTAIN-REVEAL FOOTER
========================================= */

function Footer() {
  const currentYear = new Date().getFullYear();
  const { pathname } = useLocation();

  const wrapperRef = useRef(null);
  const giantTextRef = useRef(null);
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

  // GSAP ScrollTrigger curtain parallax (re-synced on route changes & page height changes)
  useEffect(() => {
    if (typeof window === "undefined" || !wrapperRef.current) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        giantTextRef.current,
        { y: "10vh", scale: 0.85, opacity: 0 },
        {
          y: "0vh",
          scale: 1,
          opacity: 1,
          ease: "power1.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 90%",
            end: "bottom bottom",
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        [headingRef.current, linksRef.current],
        { y: 44, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 65%",
            end: "bottom bottom",
            scrub: 0.7,
          },
        }
      );
    }, wrapperRef);

    // Keep trigger positions accurate when dynamic pages (About ribbon / Resume PDF) finish sizing
    let rafId = 0;
    const scheduleRefresh = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        ScrollTrigger.refresh();
      });
    };

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleRefresh)
        : null;
    if (ro) ro.observe(document.body);
    const settleTimer = window.setTimeout(scheduleRefresh, 350);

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
          {/* Ambient Champagne Aurora & Architectural Grid */}
          <div className="cf-aurora" aria-hidden="true" />
          <div className="cf-grid" aria-hidden="true" />

          {/* Giant Background Watermark */}
          <div ref={giantTextRef} className="cf-giant" aria-hidden="true">
            AASIF
          </div>

          {/* 1. Diagonal Sleek Marquee */}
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
              {/* Primary Connect & Resume Pills */}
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
              </div>

              {/* Secondary Portfolio Navigation Pills */}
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
          </div>

          {/* 3. Bottom Bar / Credits */}
          <div className="cf-bottom">
            <div className="cf-copy">
              © {currentYear} Mohammed Aasif. All rights reserved.
            </div>

            <div className="cf-pill cf-credit">
              <span>Crafted with</span>
              <span className="cf-heart" aria-hidden="true">❤</span>
              <span>by</span>
              <strong>Mohammed Aasif</strong>
            </div>

            <MagneticPill
              as="button"
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="cf-pill cf-top-btn"
            >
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