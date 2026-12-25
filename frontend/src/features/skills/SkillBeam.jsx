import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  Code2,
  Database,
  Layers,
  Layout,
  Network,
  Server,
  Wrench,
} from "lucide-react";

const DEVICON_BASE = "https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons";

const SKILL_ICON_PATHS = {
  java: "java/java-original.svg",
  "spring boot": "spring/spring-original.svg",
  hibernate: "hibernate/hibernate-original.svg",
  "hibernate / jpa": "hibernate/hibernate-original.svg",
  node: "nodejs/nodejs-original.svg",
  "node.js": "nodejs/nodejs-original.svg",
  express: "express/express-original.svg",
  "express.js": "express/express-original.svg",
  maven: "maven/maven-original.svg",
  react: "react/react-original.svg",
  javascript: "javascript/javascript-original.svg",
  html: "html5/html5-original.svg",
  css: "css3/css3-original.svg",
  "tailwind css": "tailwindcss/tailwindcss-original.svg",
  vite: "vitejs/vitejs-original.svg",
  "react router": "reactrouter/reactrouter-original.svg",
  mysql: "mysql/mysql-original.svg",
  postgresql: "postgresql/postgresql-original.svg",
  supabase: "supabase/supabase-original.svg",
  firebase: "firebase/firebase-original.svg",
  "firebase hosting": "firebase/firebase-original.svg",
  mongodb: "mongodb/mongodb-original.svg",
  git: "git/git-original.svg",
  github: "github/github-original.svg",
  "vs code": "vscode/vscode-original.svg",
  "intellij idea": "intellij/intellij-original.svg",
  postman: "postman/postman-original.svg",
  docker: "docker/docker-original.svg",
  figma: "figma/figma-original.svg",
  vercel: "vercel/vercel-original.svg",
};

/* Shared passive scroll watcher (0 React re-renders) to keep touch scrolling at 60fps */
const scrollSubscribers = new Set();
let scrollIdleTimer = 0;
let isWindowScrolling = false;
let scrollListenerBound = false;

function handleWindowScroll() {
  if (!isWindowScrolling) {
    isWindowScrolling = true;
    scrollSubscribers.forEach((cb) => cb(true));
  }
  window.clearTimeout(scrollIdleTimer);
  scrollIdleTimer = window.setTimeout(() => {
    isWindowScrolling = false;
    scrollSubscribers.forEach((cb) => cb(false));
  }, 120);
}

function subscribeScrollState(cb) {
  scrollSubscribers.add(cb);
  if (!scrollListenerBound && typeof window !== "undefined") {
    scrollListenerBound = true;
    window.addEventListener("scroll", handleWindowScroll, { passive: true });
  }
  return () => {
    scrollSubscribers.delete(cb);
    if (
      scrollSubscribers.size === 0 &&
      scrollListenerBound &&
      typeof window !== "undefined"
    ) {
      window.removeEventListener("scroll", handleWindowScroll);
      window.clearTimeout(scrollIdleTimer);
      isWindowScrolling = false;
      scrollListenerBound = false;
    }
  };
}

function getCategoryIcon(category = "") {
  const name = category.toLowerCase();
  if (name.includes("backend")) return Server;
  if (name.includes("frontend")) return Layout;
  if (name.includes("data") || name.includes("platform")) return Database;
  if (name.includes("tool")) return Wrench;
  return Code2;
}

function SkillLogo({ name }) {
  const [failed, setFailed] = useState(false);
  const key = name.trim().toLowerCase();
  const iconPath = SKILL_ICON_PATHS[key];

  if (key.includes("rest api") || key === "api") {
    return <Network size={18} strokeWidth={1.9} aria-hidden="true" />;
  }

  if (key.includes("jpa") && !key.includes("hibernate")) {
    return <Layers size={18} strokeWidth={1.9} aria-hidden="true" />;
  }

  if (key === "framer motion") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path d="M5 2h14v7h-7L5 2Z" fill="#0055FF" />
        <path d="M5 9h7l7 7H5V9Z" fill="#7B2FF7" />
        <path d="M5 16h7v6l-7-6Z" fill="#E10098" />
      </svg>
    );
  }

  if (!iconPath || failed) {
    return <Code2 size={18} strokeWidth={1.9} aria-hidden="true" />;
  }

  return (
    <img
      src={`${DEVICON_BASE}/${iconPath}`}
      alt=""
      width={20}
      height={20}
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}

function buildBeamPath(x1, y1, x2, y2, stacked) {
  if (stacked) {
    const dy = y2 - y1;
    const cy1 = y1 + dy * 0.56;
    const cy2 = y2 - dy * 0.56;
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${cy1.toFixed(1)}, ${x2.toFixed(1)} ${cy2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }

  const dx = x2 - x1;
  const cx1 = x1 + dx * 0.56;
  const cx2 = x2 - dx * 0.56;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${y1.toFixed(1)}, ${cx2.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

function SkillBeam({ group }) {
  const idPrefix = useId().replace(/:/g, "");
  const cardRef = useRef(null);
  const stageRef = useRef(null);
  const hubRef = useRef(null);
  const svgRef = useRef(null);
  const nodeRefs = useRef({});

  const [paths, setPaths] = useState([]);
  const [svgSize, setSvgSize] = useState({ width: 0, height: 0 });
  const [isStacked, setIsStacked] = useState(false);
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  const skills = useMemo(
    () => (Array.isArray(group.skills) ? group.skills : []),
    [group.skills]
  );

  const { leftSkills, rightSkills } = useMemo(() => {
    const mid = Math.ceil(skills.length / 2);
    return {
      leftSkills: skills.slice(0, mid),
      rightSkills: skills.slice(mid),
    };
  }, [skills]);

  const CategoryIcon = getCategoryIcon(group.category);

  // Only animate cards currently inside the viewport (0% idle GPU off-screen)
  useEffect(() => {
    const card = cardRef.current;
    if (!card || typeof IntersectionObserver === "undefined") return undefined;

    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: isStacked ? "0px" : "60px 0px" }
    );
    io.observe(card);
    return () => io.disconnect();
  }, [isStacked]);

  // Pause mobile CSS beam repaints during active touch scroll
  useEffect(() => {
    if (!isStacked) {
      cardRef.current?.removeAttribute("data-scrolling");
      return undefined;
    }

    return subscribeScrollState((scrolling) => {
      const card = cardRef.current;
      if (!card) return;
      if (scrolling) {
        card.setAttribute("data-scrolling", "true");
      } else {
        card.removeAttribute("data-scrolling");
      }
    });
  }, [isStacked]);

  // Pause desktop SMIL animations when off-screen
  useEffect(() => {
    if (isStacked) return;
    const svg = svgRef.current;
    if (!svg || typeof svg.pauseAnimations !== "function") return;
    if (isVisible) {
      svg.unpauseAnimations();
    } else {
      svg.pauseAnimations();
    }
  }, [isVisible, isStacked]);

  // Measure node positions & build one-by-one sequential wave coordinates
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const hub = hubRef.current;
    if (!stage || !hub) return undefined;

    let rafId = 0;
    let lastW = -1;
    let lastH = -1;
    let lastStacked = null;

    const measure = () => {
      const stageRect = stage.getBoundingClientRect();
      const hubRect = hub.getBoundingClientRect();
      const w = Math.round(stageRect.width);
      const h = Math.round(stageRect.height);
      const stacked = stageRect.width <= 680;

      // Skip redundant updates (e.g. mobile browser address bar show/hide)
      if (w === lastW && h === lastH && stacked === lastStacked) return;
      lastW = w;
      lastH = h;
      lastStacked = stacked;

      const totalCount = leftSkills.length + rightSkills.length;
      const cycleDur = Math.max(2.6, 1.8 + totalCount * 0.25);
      const step =
        totalCount > 1 ? (cycleDur * 0.52) / (totalCount - 1) : 0;

      const nextPaths = [];
      let order = 0;

      const connectSide = (list, side) => {
        const count = list.length;

        list.forEach((skill, idx) => {
          const key = `${side}-${idx}`;
          const node = nodeRefs.current[key];
          if (!node) return;

          const nodeRect = node.getBoundingClientRect();
          const offsetRatio = count > 1 ? idx - (count - 1) / 2 : 0;

          let x1;
          let y1;
          let x2;
          let y2;

          if (stacked) {
            const portSpanX = Math.min(54, hubRect.width * 0.28);
            const spreadX =
              count > 1 ? (offsetRatio / (count - 1)) * portSpanX : 0;

            x1 = nodeRect.left + nodeRect.width / 2 - stageRect.left;
            y1 =
              side === "left"
                ? nodeRect.bottom - stageRect.top
                : nodeRect.top - stageRect.top;
            x2 = hubRect.left + hubRect.width / 2 - stageRect.left + spreadX;
            y2 =
              side === "left"
                ? hubRect.top - stageRect.top
                : hubRect.bottom - stageRect.top;
          } else {
            const portSpanY = Math.min(28, hubRect.height * 0.22);
            const spreadY =
              count > 1 ? (offsetRatio / (count - 1)) * portSpanY : 0;

            x1 =
              side === "left"
                ? nodeRect.right - stageRect.left + 4
                : nodeRect.left - stageRect.left - 4;
            y1 = nodeRect.top + nodeRect.height / 2 - stageRect.top;
            x2 =
              side === "left"
                ? hubRect.left - stageRect.left - 5
                : hubRect.right - stageRect.left + 5;
            y2 = hubRect.top + hubRect.height / 2 - stageRect.top + spreadY;
          }

          // Strict sequential one-by-one fire order + clean hidden hold between waves
          const dur = `${cycleDur.toFixed(2)}s`;
          const begin = `${(order * step).toFixed(2)}s`;
          order += 1;

          const dx = x2 - x1;
          const spanX = dx * 0.42;
          const padX = (dx >= 0 ? 1 : -1) * 8;
          const gx1Start = (x1 - spanX - padX).toFixed(1);
          const gx2Start = (x1 - padX).toFixed(1);
          const gx1End = (x2 + padX).toFixed(1);
          const gx2End = (x2 + spanX + padX).toFixed(1);

          nextPaths.push({
            key,
            side,
            skill,
            d: buildBeamPath(x1, y1, x2, y2, stacked),
            gx1Start,
            gx2Start,
            gx1Values: `${gx1Start};${gx1End};${gx1End}`,
            gx2Values: `${gx2Start};${gx2End};${gx2End}`,
            dur,
            begin,
          });
        });
      };

      connectSide(leftSkills, "left");
      connectSide(rightSkills, "right");

      setIsStacked(stacked);
      setSvgSize({ width: w, height: h });
      setPaths(nextPaths);
    };

    const scheduleMeasure = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };

    scheduleMeasure();

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleMeasure)
        : null;
    if (ro) {
      ro.observe(stage);
      ro.observe(hub);
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(scheduleMeasure).catch(() => {});
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [group.id, leftSkills, rightSkills]);

  const setNodeRef = (key) => (el) => {
    if (el) nodeRefs.current[key] = el;
    else delete nodeRefs.current[key];
  };

  return (
    <article
      ref={cardRef}
      className={`sb-card${group.featured ? " sb-card-featured" : ""}`}
      data-visible={String(isVisible)}
      data-stacked={String(isStacked)}
      aria-label={group.category}
    >
      {/* Top Meta Bar */}
      <div className="sb-card-meta">
        <span className="sb-card-number">
          {String(group.id).padStart(2, "0")}
        </span>

        {group.featured && (
          <span className="sb-featured-badge">Primary Focus</span>
        )}
      </div>

      {/* Glass Tube (Desktop) / Sleek Line (Mobile) + One-by-One Gradient Beam */}
      <div ref={stageRef} className="sb-stage">
        <svg
          ref={svgRef}
          className="sb-svg"
          width={svgSize.width}
          height={svgSize.height}
          viewBox={`0 0 ${svgSize.width || 1} ${svgSize.height || 1}`}
          fill="none"
          aria-hidden="true"
        >
          {isStacked ? (
            <>
              <defs>
                <linearGradient
                  id={`${idPrefix}-mtop`}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#facc15" />
                  <stop offset="72%" stopColor="#e037ef" />
                  <stop offset="88%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
                <linearGradient
                  id={`${idPrefix}-mbot`}
                  x1="0%"
                  y1="100%"
                  x2="0%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#facc15" />
                  <stop offset="72%" stopColor="#f59e0b" />
                  <stop offset="88%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>

              {paths.map((tube) => (
                <g key={`${idPrefix}-m-${tube.key}`}>
                  <path className="sb-tube-rim" d={tube.d} />
                  <path
                    className="sb-mobile-beam"
                    d={tube.d}
                    pathLength="100"
                    stroke={`url(#${idPrefix}-${
                      tube.side === "left" ? "mtop" : "mbot"
                    })`}
                    style={{
                      animationDuration: tube.dur,
                      animationDelay: tube.begin,
                    }}
                  />
                </g>
              ))}
            </>
          ) : (
            <>
              {/* Desktop: Per-beam one-by-one sliding gradient inside 3D glass tubes */}
              <defs>
                {paths.map((tube) => {
                  const gradId = `${idPrefix}-grad-${tube.key}`;
                  return (
                    <linearGradient
                      key={gradId}
                      id={gradId}
                      gradientUnits="userSpaceOnUse"
                      x1={tube.gx1Start}
                      x2={tube.gx2Start}
                      y1={0}
                      y2={0}
                    >
                      <animate
                        attributeName="x1"
                        values={tube.gx1Values}
                        keyTimes="0;0.3;1"
                        dur={tube.dur}
                        begin={tube.begin}
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="x2"
                        values={tube.gx2Values}
                        keyTimes="0;0.3;1"
                        dur={tube.dur}
                        begin={tube.begin}
                        repeatCount="indefinite"
                      />
                      <stop offset="0%" stopColor="#d4a024" stopOpacity="0" />
                      <stop offset="28%" stopColor="#eab308" stopOpacity="0.55" />
                      <stop offset="68%" stopColor="#6366f1" stopOpacity="0.95" />
                      <stop offset="92%" stopColor="#a855f7" stopOpacity="1" />
                      <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                    </linearGradient>
                  );
                })}
              </defs>

              {/* Pass 1: 3D Glass Tube Casing */}
              {paths.map((tube) => (
                <g key={`${idPrefix}-casing-${tube.key}`}>
                  <path className="sb-tube-shadow" d={tube.d} />
                  <path className="sb-tube-rim" d={tube.d} />
                  <path className="sb-tube-glass" d={tube.d} />
                  <path className="sb-tube-tint" d={tube.d} />
                </g>
              ))}

              {/* Pass 2: One-by-One Gradient Beam */}
              {paths.map((tube) => {
                const gradUrl = `url(#${idPrefix}-grad-${tube.key})`;
                return (
                  <g key={`${idPrefix}-beam-${tube.key}`}>
                    <path className="sb-beam-glow" d={tube.d} stroke={gradUrl} />
                    <path className="sb-beam-core" d={tube.d} stroke={gradUrl} />
                  </g>
                );
              })}

              {/* Pass 3: Top Glossy Glass Specular Highlight */}
              {paths.map((tube) => (
                <path
                  key={`${idPrefix}-shine-${tube.key}`}
                  className="sb-tube-shine"
                  d={tube.d}
                />
              ))}
            </>
          )}
        </svg>

        {/* Left Side (Top group on mobile) */}
        <div className="sb-side sb-side-left">
          {leftSkills.map((skill, idx) => {
            const key = `left-${idx}`;
            return (
              <div
                key={skill}
                ref={setNodeRef(key)}
                className="sb-node sb-node-left"
              >
                <span className="sb-node-logo">
                  <SkillLogo name={skill} />
                </span>
                <span className="sb-node-label">{skill}</span>
                {!isStacked && <span className="sb-socket" aria-hidden="true" />}
              </div>
            );
          })}
        </div>

        {/* Center Category Hub with Metallic Tube Ports (Desktop) */}
        <div className="sb-hub-wrap">
          <div ref={hubRef} className="sb-hub">
            {!isStacked && (
              <>
                <span className="sb-hub-port sb-hub-port-a" aria-hidden="true" />
                <span className="sb-hub-port sb-hub-port-b" aria-hidden="true" />
              </>
            )}

            <span className="sb-hub-icon">
              <CategoryIcon size={25} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3 className="sb-hub-title">{group.category}</h3>
            <p className="sb-hub-desc">{group.description}</p>
          </div>
        </div>

        {/* Right Side (Bottom group on mobile) */}
        <div className="sb-side sb-side-right">
          {rightSkills.map((skill, idx) => {
            const key = `right-${idx}`;
            return (
              <div
                key={skill}
                ref={setNodeRef(key)}
                className="sb-node sb-node-right"
              >
                {!isStacked && <span className="sb-socket" aria-hidden="true" />}
                <span className="sb-node-logo">
                  <SkillLogo name={skill} />
                </span>
                <span className="sb-node-label">{skill}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Accessible flat list */}
      <ul className="sb-sr-only">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </article>
  );
}

export default SkillBeam;