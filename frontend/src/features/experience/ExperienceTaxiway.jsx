import { Fragment, useCallback, useEffect, useRef, useState } from "react";

/* =========================================
   SHARED READ-THEN-WRITE SCROLL LOOP
   (Sleeps at 0% GPU when scrolled off-screen)
========================================= */

const entries = new Set();
let raf = 0;
let last = 0;
let listening = false;

function tick(now) {
  raf = 0;
  const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
  last = now;
  let again = false;

  for (const e of entries) {
    if (e.active) e.scene.read?.();
  }
  for (const e of entries) {
    if (e.active && e.scene.write(now, dt)) again = true;
  }

  if (again) raf = requestAnimationFrame(tick);
  else last = 0;
}

function wake() {
  if (raf) return;
  for (const e of entries) {
    if (e.active) {
      raf = requestAnimationFrame(tick);
      return;
    }
  }
}

function listen() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", wake, { passive: true, capture: true });
  window.addEventListener("resize", wake, { passive: true });
}

function addScene(el, scene, margin = "45% 0px") {
  listen();
  const entry = { scene, active: false };
  entries.add(entry);

  const io = new IntersectionObserver(
    ([e]) => {
      entry.active = Boolean(e?.isIntersecting);
      scene.onActive?.(entry.active);
      if (entry.active) wake();
    },
    { rootMargin: margin }
  );
  io.observe(el);

  return () => {
    io.disconnect();
    entries.delete(entry);
  };
}

// Style write cache (avoids redundant DOM writes)
const styleCache = new WeakMap();

function put(el, prop, value) {
  if (!el) return;
  let c = styleCache.get(el);
  if (!c) {
    c = {};
    styleCache.set(el, c);
  }
  if (c[prop] === value) return;
  c[prop] = value;
  el.style.setProperty(prop, value);
}

// Time-based smoothing (identical feel on 60Hz & 120Hz displays)
function follow(current, target, dt, tau) {
  const next = current + (target - current) * (1 - Math.exp(-dt / tau));
  return Math.abs(target - next) < 2e-5 ? target : next;
}

const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
const smooth = (u) => u * u * (3 - 2 * u);

/* =========================================
   TAXIWAY GEOMETRY (3 EXPERIENCE STATIONS -> RUNWAY 26)
========================================= */

const TAXI = {
  ground: 620,
  stations: [118, 214, 310],
  runway: 372,
  lift: [452, 520],
};

function taxiX(y, narrow) {
  const sm = (a, b) => smooth(clamp((y - a) / (b - a)));
  const base = narrow ? 50 : 66;
  const bend = narrow ? 9 : 8;
  return base - bend * sm(140, 190) + bend * 1.25 * sm(236, 290);
}

function taxiY(p) {
  return 28 + 500 * (0.76 * p + 0.24 * p * p * p * p);
}

/* =========================================
   CRISP TOP-DOWN LUXURY PRIVATE JET SVG
========================================= */

function JetTop({ shadow = false }) {
  return (
    <>
      <svg
        className="etw-jet-svg"
        viewBox="0 0 200 224"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {!shadow && (
          <defs>
            <linearGradient
              id="etw-fuselage"
              x1="88"
              y1="0"
              x2="112"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#bdb6a8" />
              <stop offset="28%" stopColor="#f8f5ee" />
              <stop offset="52%" stopColor="#ffffff" />
              <stop offset="76%" stopColor="#e6decb" />
              <stop offset="100%" stopColor="#9c9382" />
            </linearGradient>
            <linearGradient
              id="etw-wing-l"
              x1="100"
              y1="88"
              x2="8"
              y2="146"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#f3eee3" />
              <stop offset="55%" stopColor="#ded6c5" />
              <stop offset="100%" stopColor="#b9ae98" />
            </linearGradient>
            <linearGradient
              id="etw-wing-r"
              x1="100"
              y1="88"
              x2="192"
              y2="146"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#f7f3ea" />
              <stop offset="55%" stopColor="#e3dccb" />
              <stop offset="100%" stopColor="#bfb59f" />
            </linearGradient>
            <linearGradient id="etw-engine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#9b9282" />
              <stop offset="50%" stopColor="#f5f0e4" />
              <stop offset="100%" stopColor="#8d8474" />
            </linearGradient>
          </defs>
        )}

        {/* Swept Left & Right Main Wings */}
        <path
          d="M92 78 L12 128 C7 131 6 135 7 139 L12 145 L91 124 Z"
          fill={shadow ? "#090705" : "url(#etw-wing-l)"}
        />
        <path
          d="M108 78 L188 128 C193 131 194 135 193 139 L188 145 L109 124 Z"
          fill={shadow ? "#090705" : "url(#etw-wing-r)"}
        />

        {/* Subtle Flap & Winglet Trim */}
        {!shadow && (
          <>
            <path
              d="M88 119 L18 141"
              stroke="#9d927e"
              strokeWidth="1"
              opacity="0.65"
            />
            <path
              d="M112 119 L182 141"
              stroke="#9d927e"
              strokeWidth="1"
              opacity="0.65"
            />
            <path
              d="M10 130 L7 141 L12 145"
              stroke="#c9a45c"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M190 130 L193 141 L188 145"
              stroke="#c9a45c"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </>
        )}

        {/* Twin Rear-Mounted Jet Engines */}
        <rect
          x="76.5"
          y="138"
          width="11.5"
          height="32"
          rx="5.5"
          fill={shadow ? "#090705" : "url(#etw-engine)"}
        />
        <rect
          x="112"
          y="138"
          width="11.5"
          height="32"
          rx="5.5"
          fill={shadow ? "#090705" : "url(#etw-engine)"}
        />

        {!shadow && (
          <>
            <rect x="86" y="148" width="7" height="10" fill="#a89e8b" />
            <rect x="107" y="148" width="7" height="10" fill="#a89e8b" />
            <ellipse cx="82.25" cy="140" rx="4.2" ry="2" fill="#2b261f" />
            <ellipse cx="117.75" cy="140" rx="4.2" ry="2" fill="#2b261f" />
            <ellipse cx="82.25" cy="169" rx="3.4" ry="1.6" fill="#3a3329" />
            <ellipse cx="117.75" cy="169" rx="3.4" ry="1.6" fill="#3a3329" />
          </>
        )}

        {/* Swept T-Tail Horizontal Stabilizer */}
        <path
          d="M96 184 L62 206 C60 208 60 211 63 213 L97 205 L103 205 L137 213 C140 211 140 208 138 206 L104 184 Z"
          fill={shadow ? "#090705" : "url(#etw-wing-r)"}
        />

        {/* Sleek Fuselage Body */}
        <path
          d="M100 8 C108 18 112 36 112 58 L112 152 C112 178 106 202 100 216 C94 202 88 178 88 152 L88 58 C88 36 92 18 100 8 Z"
          fill={shadow ? "#090705" : "url(#etw-fuselage)"}
        />

        {/* Cockpit Windshield, Champagne Accent Spine & Vertical Fin */}
        {!shadow && (
          <>
            <path
              d="M100 24 C105 26 108 32 108.5 38 L104.5 39 C103.5 34 102 31 100 30 C98 31 96.5 34 95.5 39 L91.5 38 C92 32 95 26 100 24 Z"
              fill="#1d232a"
            />
            <line
              x1="100"
              y1="44"
              x2="100"
              y2="176"
              stroke="#d4b87a"
              strokeWidth="1.2"
              opacity="0.55"
            />
            <path
              d="M100 166 L102.2 213 L100 216 L97.8 213 Z"
              fill="#c9a45c"
              opacity="0.88"
            />
          </>
        )}
      </svg>

      {!shadow && (
        <>
          <span className="etw-jet-light etw-jet-light--port" />
          <span className="etw-jet-light etw-jet-light--star" />
          <span className="etw-jet-light etw-jet-strobe etw-jet-strobe--port" />
          <span className="etw-jet-light etw-jet-strobe etw-jet-strobe--star" />
          <span className="etw-jet-light etw-jet-beacon" />
        </>
      )}
    </>
  );
}

/* =========================================
   TAXIING JET EXPERIENCE STEPS
========================================= */

function ExperienceTaxiway({ experiences = [], onSelectExperience }) {
  const sectionRef = useRef(null);
  const groundRef = useRef(null);
  const jetRef = useRef(null);
  const shadowRef = useRef(null);
  const itemRefs = useRef([]);

  const [narrow, setNarrow] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 768px), (max-aspect-ratio: 4/5)").matches
      : false
  );

  const [still, setStill] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  const narrowRef = useRef(narrow);
  useEffect(() => {
    narrowRef.current = narrow;
  }, [narrow]);

  // Listen for viewport & reduced-motion changes
  useEffect(() => {
    const mqNarrow = window.matchMedia(
      "(max-width: 768px), (max-aspect-ratio: 4/5)"
    );
    const mqStill = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onNarrow = () => setNarrow(mqNarrow.matches);
    const onStill = () => setStill(mqStill.matches);

    onNarrow();
    onStill();

    mqNarrow.addEventListener("change", onNarrow);
    mqStill.addEventListener("change", onStill);
    return () => {
      mqNarrow.removeEventListener("change", onNarrow);
      mqStill.removeEventListener("change", onStill);
    };
  }, []);

  // Core GPU draw function (zero layout reads, cached writes only)
  const draw = useCallback(
    (p, w, h) => {
      const isNarrow = narrowRef.current;
      const jetY = isNarrow ? 50 : 42;
      const y = taxiY(p);
      const x = taxiX(y, isNarrow);

      const dx = ((taxiX(y + 2, isNarrow) - taxiX(y - 2, isNarrow)) / 100) * w;
      const dy = (4 / 100) * h;
      const angle = 180 - (Math.atan2(dx, dy) * 180) / Math.PI;
      const up = smooth(
        clamp((y - TAXI.lift[0]) / (TAXI.lift[1] - TAXI.lift[0]))
      );

      put(
        groundRef.current,
        "transform",
        `translate3d(0, ${((-(y - jetY) / TAXI.ground) * 100).toFixed(3)}%, 0)`
      );

      const placeX = (x / 100) * w;
      const basePlace = `translate3d(${placeX.toFixed(1)}px, 0, 0)`;

      put(
        jetRef.current,
        "transform",
        `${basePlace} translate(-50%, -50%) rotate(${angle.toFixed(
          2
        )}deg) scale(${(1 + up * 0.3).toFixed(4)})`
      );

      const off = h * (0.045 + up * 0.14);
      put(
        shadowRef.current,
        "transform",
        `${basePlace} translate(-50%, -50%) translate(${(-off * 0.85).toFixed(
          1
        )}px, ${(off * 0.78).toFixed(1)}px) rotate(${angle.toFixed(
          2
        )}deg) scale(${(1 - up * 0.08).toFixed(4)})`
      );
      put(shadowRef.current, "opacity", (0.55 * (1 - up * 0.85)).toFixed(3));

      // Skip expensive per-frame blur filter on mobile for locked 60fps
      if (!isNarrow) {
        put(
          shadowRef.current,
          "filter",
          `blur(${(2 + up * 10).toFixed(1)}px)`
        );
      }

      const active = Math.max(
        0,
        Math.min(
          experiences.length - 1,
          TAXI.stations.reduce((n, s) => (y >= s - 8 ? n + 1 : n), 0) - 1
        )
      );

      itemRefs.current.forEach((li, i) => {
        if (!li) return;
        li.classList.toggle("is-on", i === active || (!isNarrow && i < active));
        li.classList.toggle("is-now", i === active);
      });
    },
    [experiences.length]
  );

  // Register scroll scene with shared RAF scheduler
  useEffect(() => {
    if (still) return undefined;
    const el = sectionRef.current;
    if (!el) return undefined;

    const stage = el.querySelector(":scope > .etw-stage");
    let rect = el.getBoundingClientRect();
    let vh = window.innerHeight;
    let sh = stage ? stage.offsetHeight : vh;
    let w = el.clientWidth;
    let curPin = -1;

    return addScene(el, {
      read() {
        rect = el.getBoundingClientRect();
        vh = window.innerHeight;
        sh = stage ? stage.offsetHeight : vh;
        w = el.clientWidth;
      },
      write(_now, dt) {
        const targetPin = stage
          ? clamp(-rect.top / Math.max(1, rect.height - sh))
          : 0;
        const tau = narrowRef.current ? 0.065 : 0.09;
        curPin = curPin < 0 ? targetPin : follow(curPin, targetPin, dt, tau);
        draw(curPin, w, sh || vh);
        return curPin !== targetPin;
      },
      onActive(on) {
        if (groundRef.current) {
          put(groundRef.current, "will-change", on ? "transform" : "auto");
        }
        if (jetRef.current) {
          put(jetRef.current, "will-change", on ? "transform" : "auto");
        }
      },
    });
  }, [draw, still, narrow]);

  // Reduced-motion static mid-runway snapshot
  useEffect(() => {
    if (!still || !sectionRef.current) return;
    draw(0.42, sectionRef.current.clientWidth, window.innerHeight);
    itemRefs.current.forEach((li) => li?.classList.add("is-on"));
  }, [draw, still, narrow]);

  const at = (y) => `${((y / TAXI.ground) * 100).toFixed(4)}%`;

  // Pre-sampled curving taxiway centerline + edge lights
  const linePoints = [];
  for (let y = 0; y <= TAXI.runway + 4; y += 2) {
    linePoints.push(`${taxiX(y, narrow).toFixed(3)},${y}`);
  }

  const edgeLights = [];
  for (let y = 10; y < TAXI.runway - 6; y += 24) {
    edgeLights.push([y, taxiX(y, narrow)]);
  }

  const rx = taxiX(TAXI.runway, narrow);

  return (
    <section
      ref={sectionRef}
      className={`etw-section${still ? " etw-section--still" : ""}`}
      aria-labelledby="career-runway-title"
    >
      <div className="etw-stage">
        {/* Moving Warm-Obsidian Apron & Runway */}
        <div className="etw-ground" ref={groundRef} aria-hidden="true">
          <div
            className="etw-runway"
            style={{
              top: at(TAXI.runway),
              left: `${rx - (narrow ? 35 : 17)}%`,
              right: `${100 - rx - (narrow ? 35 : 17)}%`,
            }}
          >
            <div className="etw-threshold">
              {Array.from({ length: 8 }, (_, i) => (
                <span key={i} />
              ))}
            </div>
            <span className="etw-designator">26</span>
            <span className="etw-centre" />
          </div>

          <svg
            className="etw-paint"
            viewBox={`0 0 100 ${TAXI.ground}`}
            preserveAspectRatio="none"
          >
            <polyline className="etw-tyres" points={linePoints.join(" ")} />
            <polyline className="etw-line" points={linePoints.join(" ")} />
          </svg>

          {edgeLights.map(([y, x], i) => (
            <Fragment key={i}>
              <span
                className="etw-light"
                style={{
                  top: at(y),
                  left: `calc(${x}% - ${narrow ? 31 : 13}vmin)`,
                }}
              />
              <span
                className="etw-light"
                style={{
                  top: at(y),
                  left: `calc(${x}% + ${narrow ? 31 : 13}vmin)`,
                }}
              />
            </Fragment>
          ))}

          {TAXI.stations.slice(0, experiences.length).map((y, i) => (
            <span
              key={y}
              className="etw-mark"
              style={{
                top: at(y),
                left: `calc(${taxiX(y, narrow)}% + ${narrow ? 7 : 4.5}vmin)`,
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
          ))}
        </div>

        {/* Directional Vignette for Text Legibility */}
        <div className="etw-shade" aria-hidden="true" />

        {/* Ground Shadow + Luxury Top-Down Jet */}
        <div
          className="etw-jet etw-jet--shadow"
          ref={shadowRef}
          aria-hidden="true"
        >
          <JetTop shadow />
        </div>
        <div className="etw-jet" ref={jetRef} aria-hidden="true">
          <JetTop />
        </div>

        {/* Left Copy Column (Desktop) / Top Header + Bottom Active Step (Mobile) */}
        <div className="etw-copy">
          <div className="etw-heading">
            <p className="etw-label">Career Runway · Scroll to Taxi</p>
            <h2 className="etw-title" id="career-runway-title">
              From learning
              <span>
                to <em>takeoff.</em>
              </span>
            </h2>
          </div>

          <ol className="etw-steps">
            {experiences.map((item, i) => (
              <li
                key={item.id}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
              >
                <button
                  type="button"
                  className="etw-step-btn"
                  onClick={() => onSelectExperience?.(item.id)}
                >
                  <div className="etw-step-meta">
                    <span className="etw-step-num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="etw-step-type">{item.type}</span>
                    <span className="etw-step-date">{item.duration}</span>
                  </div>
                  <h3>{item.role}</h3>
                  <h4>{item.organization}</h4>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default ExperienceTaxiway;