import { useEffect, useRef, useState } from "react";

function ProjectOrbit({ projects = [], onSelectProject }) {
  const stageRef = useRef(null);
  const itemRefs = useRef([]);
  const [isDragging, setIsDragging] = useState(false);

  const count = projects.length;

  const animRef = useRef({
    angle: 0,
    velocity: 0.4,
    dragging: false,
    visible: true,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    dragVelocity: 0,
    moved: false,
    axis: null,
    width: 900,
  });

  // Pre-decode all 4 screenshots once for crisp 60fps orbit rendering
  useEffect(() => {
    projects.forEach((p) => {
      if (!p.imageUrl) return;
      const img = new Image();
      img.decoding = "async";
      img.src = p.imageUrl;
      if (typeof img.decode === "function") {
        img.decode().catch(() => {});
      }
    });
  }, [projects]);

  // Measure container width on resize (zero layout reads during RAF)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const measure = () => {
      animRef.current.width = stage.clientWidth || 360;
    };

    measure();
    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(stage);
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Auto-pause RAF only when scrolled off-screen (0% GPU while reading cards below)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        animRef.current.visible = Boolean(entry?.isIntersecting);
      },
      { rootMargin: "120px 0px" }
    );
    io.observe(stage);
    return () => io.disconnect();
  }, []);

  // Continuous 60fps 3D spherical orbit loop (never stops on hover or click)
  useEffect(() => {
    if (count === 0) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let lastTime = performance.now();

    const paint = () => {
      const s = animRef.current;
      const w = s.width;
      const isCompact = w < 640;

      const radiusX = isCompact
        ? Math.min(w * 0.36, 150)
        : Math.min(w * 0.35, 360);
      const radiusZ = radiusX * (isCompact ? 0.56 : 0.52);
      const arcLift = isCompact ? 8 : 16;
      const step = (Math.PI * 2) / count;

      for (let i = 0; i < count; i += 1) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const theta = s.angle + i * step;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const depth = (cosT + 1) * 0.5; // 0 (back) -> 1 (front center)

        const x = sinT * radiusX;
        const y = (0.5 - depth) * arcLift * 2;
        const z = cosT * radiusZ;
        const rotY = sinT * (isCompact ? 22 : 30);
        const scale =
          (isCompact ? 0.66 : 0.66) + depth * (isCompact ? 0.34 : 0.38);
        const opacity = 0.42 + depth * 0.58;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(
          1
        )}px, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(
          1
        )}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(depth * 100));

        if (depth > 0.86) {
          if (!el.hasAttribute("data-active")) {
            el.setAttribute("data-active", "true");
          }
        } else if (el.hasAttribute("data-active")) {
          el.removeAttribute("data-active");
        }
      }
    };

    const tick = (now) => {
      rafId = requestAnimationFrame(tick);

      const s = animRef.current;
      if (!s.visible) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!s.dragging) {
        const isCompact = s.width < 640;
        const baseSpeed = reduce ? 0 : isCompact ? 0.38 : 0.42;
        const ease = 1 - Math.exp(-dt * 4);
        s.velocity += (baseSpeed - s.velocity) * ease;
        s.angle += s.velocity * dt;
      }

      paint();
    };

    paint();
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [count]);

  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const s = animRef.current;
    s.pointerId = e.pointerId;
    s.startX = e.clientX;
    s.startY = e.clientY;
    s.lastX = e.clientX;
    s.lastTime = performance.now();
    s.dragVelocity = 0;
    s.moved = false;
    s.axis = null;
  };

  const onPointerMove = (e) => {
    const s = animRef.current;
    if (s.pointerId !== e.pointerId) return;

    const totalDx = e.clientX - s.startX;
    const totalDy = e.clientY - s.startY;

    if (!s.axis) {
      if (Math.hypot(totalDx, totalDy) < 8) return;
      if (e.pointerType === "touch" && Math.abs(totalDy) > Math.abs(totalDx)) {
        // Vertical swipe -> native mobile page scroll
        s.axis = "y";
        return;
      }
      s.axis = "x";
      s.dragging = true;
      s.moved = true;
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if capture is unavailable
      }
    }

    if (s.axis !== "x") return;

    const now = performance.now();
    const dx = e.clientX - s.lastX;
    const dt = Math.max(0.004, (now - s.lastTime) / 1000);
    const sensitivity = s.width < 640 ? 0.01 : 0.0065;

    s.angle += dx * sensitivity;
    s.dragVelocity = (dx * sensitivity) / dt;
    s.lastX = e.clientX;
    s.lastTime = now;
  };

  const releasePointer = (e) => {
    const s = animRef.current;
    if (s.pointerId !== e.pointerId) return;

    if (s.dragging) {
      s.dragging = false;
      // Only apply fling velocity if actually dragged; quick clicks never slow it down
      if (s.moved && Math.abs(s.dragVelocity) > 0.1) {
        s.velocity = Math.max(-3.2, Math.min(3.2, s.dragVelocity * 0.45));
      }
      setIsDragging(false);
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if already released
      }
    }

    s.pointerId = null;
    s.axis = null;
  };

  const handleCardClick = (projectNumber) => {
    if (animRef.current.moved) return;
    onSelectProject?.(projectNumber);
  };

  return (
    <div
      ref={stageRef}
      className="project-orbit"
      role="region"
      aria-label="Rotating 3D showcase of my 4 projects"
      data-dragging={isDragging ? "true" : undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={releasePointer}
      onPointerCancel={releasePointer}
      onLostPointerCapture={releasePointer}
    >
      <div className="project-orbit-ring" aria-hidden="true" />

      <div className="project-orbit-scene">
        {projects.map((project, idx) => (
          <button
            key={project.number || project.title}
            type="button"
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            className="project-orbit-card"
            onClick={() => handleCardClick(project.number)}
            aria-label={`Jump to ${project.title} details`}
          >
            <span className="project-orbit-media">
              <img
                src={project.imageUrl}
                alt={project.imageAlt || `${project.title} screenshot`}
                loading="eager"
                decoding="async"
                draggable={false}
              />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default ProjectOrbit;