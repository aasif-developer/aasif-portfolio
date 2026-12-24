import * as React from "react";
import { highlights as defaultItems } from "./aboutData";

/**
 * QuickGlanceRibbon
 *
 * Scroll story for the "Quick Glance" stats, on top of the fixed MeteorGrid:
 *   1. the stage pins, the title "Beyond the Code." is shown
 *   2. a ribbon of glassy stat cards, bent around a helix, rises and spins past
 *   3. the stat cards land in a centered grid (3-3-2 desktop, 2x4 mobile)
 */

/* ---------------------------------------------------------------
   motion helpers
--------------------------------------------------------------- */

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const seg = (p, a, b) => clamp01((p - a) / (b - a));
const easeInOut = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeSine = (t) => 0.5 - 0.5 * Math.cos(Math.PI * t);

/* Scroll windows of the story, 0 to 1 over the pinned distance. */
const PHASE = {
  titleMove: [0.42, 0.56],
  helix: [0.0, 0.65],
  grid: [0.54, 0.62],
  gridStagger: 0.02,
  calmIn: [0.42, 0.58],
};

/* Cards per helix turn, slices per card, rise per turn, tilts. */
const HELIX = { perTurn: 7, slices: 3, pitch: 1.34, tiltZ: -17, tiltX: -9 };

function helix(p) {
  const t = seg(p, PHASE.helix[0], PHASE.helix[1]);
  return {
    rise: easeSine(t) * 0.35 + t * 0.65,
    spin: -0.85 * Math.PI + t * 2.1 * Math.PI,
    t,
  };
}

function gridCard(p, i) {
  const a = PHASE.grid[0] + i * PHASE.gridStagger;
  return easeOut(seg(p, a, a + (PHASE.grid[1] - PHASE.grid[0])));
}

/* ---------------------------------------------------------------
   card drawing (baked glassy shine -> cached lightweight WebP)
--------------------------------------------------------------- */

const CARD_W = 1200;
const CARD_H = 800;
const TEX_SCALE = 0.6; // renders crisp 720x480 textures (~70% lighter on GPU)
const CARD_CACHE = new Map();

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function fitFont(ctx, text, weight, size, maxW, family) {
  let s = size;
  ctx.font = `${weight} ${s}px ${family}`;
  while (ctx.measureText(text).width > maxW && s > 20) {
    s -= 4;
    ctx.font = `${weight} ${s}px ${family}`;
  }
  return s;
}

function cardBlob(item, family) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(CARD_W * TEX_SCALE);
  canvas.height = Math.round(CARD_H * TEX_SCALE);
  const ctx = canvas.getContext("2d");
  ctx.scale(TEX_SCALE, TEX_SCALE);

  const m = 36;
  const x = m;
  const y = m;
  const w = CARD_W - 2 * m;
  const h = CARD_H - 2 * m;
  const r = 64;
  const cx = CARD_W / 2;

  // 1. Soft warm drop shadow + frosted crystal glass base gradient
  const baseGrad = ctx.createLinearGradient(x, y, x + w, y + h);
  baseGrad.addColorStop(0, "#ffffff");
  baseGrad.addColorStop(0.5, "#fdfaf2");
  baseGrad.addColorStop(1, "#f6eedc");

  ctx.shadowColor = "rgba(60, 48, 25, 0.22)";
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = baseGrad;
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  // 2. Clipped inner glass reflections & champagne sheen (baked once -> 0 lag)
  ctx.save();
  roundRectPath(ctx, x, y, w, h, r);
  ctx.clip();

  // Warm ambient corner highlights
  const topGlow = ctx.createRadialGradient(
    x + w * 0.16,
    y + h * 0.08,
    10,
    x + w * 0.16,
    y + h * 0.08,
    w * 0.55
  );
  topGlow.addColorStop(0, "rgba(255, 255, 255, 0.95)");
  topGlow.addColorStop(0.5, "rgba(255, 247, 226, 0.35)");
  topGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = topGlow;
  ctx.fillRect(x, y, w, h);

  const bottomGlow = ctx.createRadialGradient(
    x + w * 0.88,
    y + h * 0.92,
    10,
    x + w * 0.88,
    y + h * 0.92,
    w * 0.52
  );
  bottomGlow.addColorStop(0, "rgba(214, 182, 114, 0.28)");
  bottomGlow.addColorStop(0.6, "rgba(214, 182, 114, 0.08)");
  bottomGlow.addColorStop(1, "rgba(214, 182, 114, 0)");
  ctx.fillStyle = bottomGlow;
  ctx.fillRect(x, y, w, h);

  // Diagonal crystal glass specular sweep (broad + crisp thin streak)
  const shineGrad = ctx.createLinearGradient(x, y, x + w * 0.9, y + h);
  shineGrad.addColorStop(0.0, "rgba(255, 255, 255, 0)");
  shineGrad.addColorStop(0.24, "rgba(255, 255, 255, 0)");
  shineGrad.addColorStop(0.36, "rgba(255, 255, 255, 0.58)");
  shineGrad.addColorStop(0.45, "rgba(255, 255, 255, 0.12)");
  shineGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.42)");
  shineGrad.addColorStop(0.54, "rgba(255, 255, 255, 0)");
  shineGrad.addColorStop(1.0, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = shineGrad;
  ctx.fillRect(x, y, w, h);

  // Top glossy glass lip reflection
  const topLip = ctx.createLinearGradient(x, y, x, y + 70);
  topLip.addColorStop(0, "rgba(255, 255, 255, 0.85)");
  topLip.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = topLip;
  ctx.fillRect(x, y, w, 70);

  // Inner bright glass bevel rim
  roundRectPath(ctx, x + 5, y + 5, w - 10, h - 10, r - 4);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
  ctx.stroke();

  ctx.restore();

  // 3. Outer metallic champagne-gold shining rim
  const rimGrad = ctx.createLinearGradient(x, y, x + w, y + h);
  rimGrad.addColorStop(0, "rgba(246, 232, 194, 0.95)");
  rimGrad.addColorStop(0.32, "rgba(184, 149, 90, 0.72)");
  rimGrad.addColorStop(0.65, "rgba(242, 224, 174, 0.95)");
  rimGrad.addColorStop(1, "rgba(154, 118, 56, 0.75)");
  ctx.lineWidth = 5;
  ctx.strokeStyle = rimGrad;
  roundRectPath(ctx, x, y, w, h, r);
  ctx.stroke();

  // 4. Centered typography (no 01/06 counter)
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  // Big metallic gold value
  fitFont(ctx, item.value, 800, 268, w - 160, family);
  const gold = ctx.createLinearGradient(cx - 280, y + h * 0.25, cx + 280, y + h * 0.55);
  gold.addColorStop(0, "#9b732d");
  gold.addColorStop(0.45, "#d8b464");
  gold.addColorStop(0.6, "#c49a47");
  gold.addColorStop(1, "#846123");
  ctx.fillStyle = gold;
  const numberY = y + h * 0.45;
  ctx.fillText(item.value, cx, numberY);

  // Label
  fitFont(ctx, item.label, 700, 68, w - 160, family);
  ctx.fillStyle = "#26221b";
  ctx.fillText(item.label, cx, numberY + 110);

  // Detail
  if ("letterSpacing" in ctx) ctx.letterSpacing = "3px";
  fitFont(ctx, item.detail || "", 600, 40, w - 160, family);
  ctx.fillStyle = "#4f493d";
  ctx.fillText((item.detail || "").toUpperCase(), cx, numberY + 188);
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";

  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else canvas.toBlob(resolve, "image/png");
      },
      "image/webp",
      0.88
    );
  });
}

/* ---------------------------------------------------------------
   styles
--------------------------------------------------------------- */

const CSS = [
  ".hrh-root{position:relative;width:100%;isolation:isolate}",
  ".hrh-root img{max-width:none;display:block}",
  ".hrh-stage{position:sticky;overflow:hidden;width:100%;pointer-events:none;contain:style}",
  ".hrh-title{position:absolute;left:0;right:0;top:0;z-index:0;will-change:transform;display:flex;flex-direction:column;align-items:center;gap:14px;padding:0 16px;text-align:center}",
  ".hrh-eyebrow{padding:4px 14px;border:1px solid var(--home-backing-edge,rgba(184,149,90,.55));border-radius:999px;background:var(--home-backing,rgba(255,255,255,.75));color:var(--home-accent-dark,#8f6f33);font-size:12px;font-weight:700;letter-spacing:2px;line-height:1.6;text-transform:uppercase}",
  ".hrh-h{margin:0;padding:6px 20px;border:1px solid var(--home-backing-edge,rgba(184,149,90,.55));border-radius:12px;background:var(--home-backing,rgba(255,255,255,.75));color:var(--home-text,#26221b);font-size:clamp(30px,5vw,56px);font-weight:800;line-height:1.15;letter-spacing:-1px}",
  ".hrh-h span{color:var(--home-accent-dark,#8f6f33)}",
  ".hrh-view{position:absolute;inset:0;perspective-origin:50% 50%}",
  ".hrh-scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}",
  ".hrh-screw,.hrh-group{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d;will-change:transform}",
  ".hrh-slice{position:absolute;left:0;top:0;transform-origin:0 0;background-repeat:no-repeat;backface-visibility:hidden}",
  ".hrh-grid{position:absolute;inset:0;z-index:5;pointer-events:none}",
  ".hrh-card{position:absolute;left:0;top:0;opacity:0;visibility:hidden;will-change:transform,opacity}",
  ".hrh-card-img{position:relative;overflow:visible}",
  ".hrh-card-img img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:fill}",
  ".hrh-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",
].join("\n");

const px = (v) => v.toFixed(2) + "px";

function prefersReduced() {
  return (
    typeof window !== "undefined" &&
    !!window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/* ---------------------------------------------------------------
   component
--------------------------------------------------------------- */

export default function QuickGlanceRibbon({
  items = defaultItems,
  eyebrow = "A QUICK GLANCE",
  titleLead = "Beyond",
  titleAccent = "the Code.",
  /** screen heights of scroll the story takes */
  screens = 2.6,
  /** fixed navbar height in px; leave undefined to measure navSelector */
  topOffset,
  navSelector = "header",
  className,
}) {
  const rootRef = React.useRef(null);
  const stageRef = React.useRef(null);
  const viewRef = React.useRef(null);
  const groupRef = React.useRef(null);
  const screwRef = React.useRef(null);
  const titleRef = React.useRef(null);
  const gridRef = React.useRef(null);

  const itemsKey = JSON.stringify(items);

  const [urls, setUrls] = React.useState(() => CARD_CACHE.get(itemsKey) || []);
  const [reduced, setReduced] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 720 : false
  );
  const [navH, setNavH] = React.useState(
    typeof topOffset === "number" ? topOffset : 0
  );

  // Reactively switch slice & card counts when crossing 720px (real phones & DevTools)
  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(max-width: 719px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const slicesPerCard = isMobile ? 1 : HELIX.slices;
  const ribbonCount = isMobile ? 10 : 16;

  // ribbon: items repeated to fill the longer helix cylinder, reversed like the demo
  const ribbon = React.useMemo(() => {
    if (!urls.length) return [];
    const count = urls.length;
    const shift = Math.floor(count / 2);
    return Array.from(
      { length: ribbonCount },
      (_, i) => urls[(i + shift * Math.floor(i / count)) % count]
    ).reverse();
  }, [urls, ribbonCount]);
  const tiles = urls;

  // height of the site's fixed header, so the pinned stage sits under it
  React.useEffect(() => {
    if (typeof topOffset === "number") {
      setNavH(topOffset);
      return undefined;
    }
    const el = document.querySelector(navSelector);
    const measure = () => {
      if (!el) return setNavH(0);
      const pos = getComputedStyle(el).position;
      setNavH(
        pos === "fixed" || pos === "sticky"
          ? Math.round(el.getBoundingClientRect().height)
          : 0
      );
    };
    measure();
    window.addEventListener("resize", measure, { passive: true });
    const ro =
      el && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measure)
        : null;
    if (ro) ro.observe(el);
    return () => {
      window.removeEventListener("resize", measure);
      if (ro) ro.disconnect();
    };
  }, [topOffset, navSelector]);

  // draw the glassy cards once and cache them across route visits
  React.useEffect(() => {
    setReduced(prefersReduced());
    const cached = CARD_CACHE.get(itemsKey);
    if (cached) {
      setUrls(cached);
      return undefined;
    }
    let live = true;
    const build = async () => {
      try {
        if (document.fonts && document.fonts.ready) await document.fonts.ready;
      } catch (e) {
        /* draw with whatever font is there */
      }
      if (!live) return;
      const family = getComputedStyle(document.body).fontFamily;
      const list = [];
      for (let i = 0; i < items.length; i++) {
        const blob = await cardBlob(items[i], family);
        if (!live) return;
        list.push(URL.createObjectURL(blob));
      }
      if (live) {
        CARD_CACHE.set(itemsKey, list);
        setUrls(list);
      }
    };
    build();
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemsKey]);

  // the scroll engine (event-driven: sleeps at 0% CPU when not scrolling)
  React.useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const view = viewRef.current;
    const group = groupRef.current;
    const screw = screwRef.current;
    const title = titleRef.current;
    const grid = gridRef.current;
    if (
      !urls.length ||
      !root ||
      !stage ||
      !view ||
      !group ||
      !screw ||
      !title ||
      !grid
    )
      return undefined;

    const slices = Array.from(screw.children);
    const cards = Array.from(grid.children);
    const n = ribbon.length;
    const S = slicesPerCard;

    const L = {
      W: 0,
      H: 0,
      run: 1,
      R: 0,
      cw: 0,
      ch: 0,
      pitch: 0,
      dTheta: 0,
      persp: 0,
      cols: 3,
      slot: [],
      tw: 0,
      th: 0,
      gridH: 0,
      gridY: 0,
      top: 0,
      g: 0,
      mobile: isMobile,
      tiltZ: HELIX.tiltZ,
      tiltX: HELIX.tiltX,
      shiftX: 0,
      titleH: 0,
      titleTop: 0,
      titleCenter: 0,
    };

    let cur = 0;
    let goal = 0;
    const shade = new Float32Array(slices.length).fill(-1);

    const draw = (force) => {
      const p = cur;
      const { W, H } = L;
      if (!W) return;
      const calm = reduced;

      // title: starts in the middle where the ribbon passes, then slides up
      const moveT = calm
        ? 1
        : easeInOut(seg(p, PHASE.titleMove[0], PHASE.titleMove[1]));
      const titleY = L.titleCenter + (L.titleTop - L.titleCenter) * moveT;
      title.style.transform = "translate3d(0," + px(titleY) + ",0)";

      // helix
      const hx = helix(p);
      if (calm || hx.t >= 1) {
        group.style.visibility = "hidden";
      } else {
        group.style.visibility = "visible";
        const span = (L.pitch * ((n - 1) * L.dTheta)) / (Math.PI * 2);
        const reach = H / 2 + span / 2 + L.ch * 1.6;
        const rise = reach * 0.65 - hx.rise * 1.65 * reach;
        const phi = hx.spin;
        const screwY = -(L.pitch * phi) / (Math.PI * 2);
        const centre = -(span / 2) + screwY;
        group.style.transform =
          "translate3d(" +
          px(L.shiftX) +
          "," +
          px(rise - centre) +
          "," +
          px(-L.R) +
          ") rotateZ(" +
          L.tiltZ +
          "deg) rotateX(" +
          L.tiltX +
          "deg)";
        screw.style.transform =
          "rotateY(" +
          ((phi * 180) / Math.PI).toFixed(3) +
          "deg) translate3d(0," +
          px(screwY) +
          ",0)";

        // shading is desktop only: changing filters is slow on phones
        if (!L.mobile) {
          for (let k = 0; k < slices.length; k++) {
            const i = Math.floor(k / (2 * S));
            const j = Math.floor(k / 2) % S;
            const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S) + phi;
            const c = k % 2 ? -Math.cos(a) : Math.cos(a);
            if (c < -0.05) continue;
            const b = 0.66 + 0.34 * Math.max(0, c);
            if (force || Math.abs(b - shade[k]) > 0.015) {
              shade[k] = b;
              slices[k].style.filter = "brightness(" + b.toFixed(3) + ")";
            }
          }
        }
      }

      // grid (pure GPU transforms: zero per-frame width/height reflows)
      const baseY = L.gridY;
      for (let i = 0; i < cards.length; i++) {
        const el = cards[i];
        const slot = L.slot[i];
        const t = calm
          ? seg(p, PHASE.calmIn[0], PHASE.calmIn[1])
          : gridCard(p, i);
        if (t <= 0) {
          el.style.opacity = "0";
          el.style.visibility = "hidden";
          continue;
        }
        el.style.visibility = "visible";
        const img = el.firstElementChild;
        if (calm) {
          el.style.opacity = String(t);
          el.style.transform =
            "translate3d(" + px(slot.x) + "," + px(baseY + slot.y) + ",0)";
          continue;
        }
        const k = 1 - t;
        const grow = 1 + 0.4 * k;
        const w = L.tw * grow;
        const h = L.th * grow;
        const row = Math.floor(i / L.cols);
        const col = i % L.cols;
        const sx = slot.x - (w - L.tw) / 2;
        const sy = baseY + slot.y;
        let fromX = sx;
        let fromY = sy;
        if (row > 0) fromY = H + h * 0.1;
        else if (col === 0) fromX = -w * 1.05;
        else if (col === L.cols - 1) fromX = W + w * 0.05;
        else fromY = -h * 1.05;
        const x = sx + (fromX - sx) * k;
        const y = sy + (fromY - sy) * k;

        el.style.opacity = String(Math.min(1, t * 3));
        if (!L.mobile) {
          img.style.filter =
            k > 0.01 ? "blur(" + (k * 7).toFixed(2) + "px)" : "";
        } else if (img.style.filter) {
          img.style.filter = "";
        }
        el.style.transform =
          "translate3d(" +
          px(x + (w - L.tw) / 2) +
          "," +
          px(y) +
          ",0) perspective(" +
          px(L.persp) +
          ") rotateX(" +
          (k * 16).toFixed(2) +
          "deg) scale(" +
          grow.toFixed(3) +
          ")";
      }
    };

    const readGoal = () => {
      const top = root.getBoundingClientRect().top;
      return L.run > 0 ? clamp01(-top / L.run) : 0;
    };

    let visible = true;
    let raf = 0;
    let last = 0;
    let drawn = -1;

    const tick = (now) => {
      raf = 0;
      if (!visible) return;
      const dt = last ? Math.min(48, now - last) : 16;
      last = now;

      if (reduced) {
        cur = goal;
      } else {
        // responsive easing on phones (65ms) and silky easing on desktop (100ms)
        const tau = L.mobile ? 65 : 100;
        const k = 1 - Math.exp(-dt / tau);
        cur += (goal - cur) * k;
        if (Math.abs(goal - cur) < 0.0002) cur = goal;
      }

      if (cur !== drawn) {
        drawn = cur;
        draw(false);
      }

      if (cur !== goal) {
        raf = requestAnimationFrame(tick);
      } else {
        last = 0;
      }
    };

    const wake = () => {
      if (!visible || raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!visible) return;
      goal = readGoal();
      if (goal !== cur) wake();
    };

    const layout = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      if (!W || !H) return;
      if (W === L.W && Math.abs(H - L.H) < 2 && L.run > 1) return;

      L.W = W;
      L.H = H;
      L.run = Math.max(1, root.offsetHeight - H);
      const mobile = W < 720;
      L.mobile = mobile;
      const g = Math.max(16, Math.min(32, W * 0.022));
      L.g = g;

      // helix
      const U = Math.max(Math.min(W, H * 1.6), H * 0.62);
      const perTurn = mobile ? 6 : HELIX.perTurn;
      L.cw = mobile ? W * 0.92 : Math.min(U * 0.4, W * 0.34);
      L.tiltZ = mobile ? -8 : HELIX.tiltZ;
      L.tiltX = mobile ? -12 : HELIX.tiltX;
      L.shiftX = mobile ? 0 : -W * 0.04;
      L.ch = L.cw / 1.5;
      L.dTheta = (Math.PI * 2) / perTurn;
      L.R = L.cw / L.dTheta;
      L.pitch = L.ch * HELIX.pitch;
      L.persp = U * (mobile ? 1.35 : 1.05);
      view.style.perspective = px(L.persp);

      const sw = 2 * L.R * Math.sin(L.dTheta / S / 2);
      const dy = (L.pitch * (L.dTheta / S)) / (Math.PI * 2);
      const skew = (Math.atan2(dy, sw) * 180) / Math.PI;
      for (let k = 0; k < slices.length; k++) {
        const back = k % 2;
        const i = Math.floor(k / (2 * S));
        const j = Math.floor(k / 2) % S;
        const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S);
        const y = -(L.pitch * a) / (Math.PI * 2);
        const el = slices[k];
        el.style.width = px(sw + 2);
        el.style.height = px(L.ch);
        el.style.backgroundSize = px(sw * S) + " " + px(L.ch);
        el.style.backgroundPosition =
          px(1 - (back ? S - 1 - j : j) * sw) + " 0px";
        if (mobile && el.style.filter) el.style.filter = "";
        el.style.transform =
          "rotateY(" +
          ((a * 180) / Math.PI).toFixed(3) +
          "deg) translate3d(" +
          px(-sw / 2 - 1) +
          "," +
          px(y - L.ch / 2 + dy / 2) +
          "," +
          px(L.R * Math.cos(L.dTheta / S / 2)) +
          ") skewY(" +
          (-skew).toFixed(3) +
          "deg)" +
          (back ? " translateX(" + px(sw + 2) + ") rotateY(180deg)" : "");
      }

      // title: measured so the grid can sit right under it
      L.titleH = title.offsetHeight;
      L.titleTop = mobile ? 10 : g * 0.5;
      L.titleCenter = H * 0.4 - L.titleH / 2;

      // grid: 3 columns on desktop (3 + 3 + 2 centered), 2 columns on phones (2 x 4)
      const cols = mobile ? 2 : 3;
      const gx = mobile ? 12 : Math.round(g * 0.9);
      const gy = mobile ? 12 : Math.round(g * 0.9);
      const gridW = Math.min(W - 2 * g, 1180);
      const rows = Math.ceil(tiles.length / cols);
      const top = L.titleTop + L.titleH + (mobile ? 14 : g * 0.8);
      const availH = H - top - g;
      let tw = (gridW - (cols - 1) * gx) / cols;
      let th = tw / 1.5;
      const maxTh = (availH - (rows - 1) * gy) / rows;
      if (th > maxTh) {
        th = Math.max(maxTh, 60);
        tw = th * 1.5;
      }
      L.cols = cols;
      L.tw = tw;
      L.th = th;
      L.gridH = rows * th + (rows - 1) * gy;
      L.gridY = top + Math.max(0, (availH - L.gridH) / 2);
      L.slot = tiles.map((_, i) => {
        const row = Math.floor(i / cols);
        const col = i % cols;
        const itemsInRow = Math.min(cols, tiles.length - row * cols);
        const rowWidth = itemsInRow * tw + (itemsInRow - 1) * gx;
        const rowLeft = (W - rowWidth) / 2;
        return {
          x: rowLeft + col * (tw + gx),
          y: row * (th + gy),
        };
      });
      cards.forEach((c) => {
        const img = c.firstElementChild;
        img.style.width = px(L.tw);
        img.style.height = px(L.th);
        c.style.width = px(L.tw);
      });

      goal = readGoal();
      cur = goal;
      drawn = cur;
      draw(true);
    };

    const io = new IntersectionObserver(
      (es) => {
        visible = es[es.length - 1].isIntersecting;
        if (visible) {
          goal = readGoal();
          if (goal !== cur) wake();
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
          last = 0;
        }
      },
      { rootMargin: "150px 0px" }
    );
    io.observe(root);

    const ro = new ResizeObserver(() => layout());
    ro.observe(stage);

    window.addEventListener("scroll", onScroll, { passive: true });
    layout();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urls, ribbon, tiles, reduced, navH, slicesPerCard, isMobile]);

  const activeScreens = isMobile ? 1.8 : screens;
  const stageHeight = "calc(100svh - " + navH + "px)";

  return (
    <section
      ref={rootRef}
      className={"hrh-root" + (className ? " " + className : "")}
      style={{ height: "calc(" + stageHeight + " * " + (activeScreens + 1) + ")" }}
      aria-label="Quick glance"
    >
      <style>{CSS}</style>

      <div
        ref={stageRef}
        className="hrh-stage"
        style={{ top: navH, height: stageHeight }}
      >
        <div ref={titleRef} className="hrh-title">
          <p className="hrh-eyebrow">{eyebrow}</p>
          <h2 className="hrh-h">
            {titleLead} <span>{titleAccent}</span>
          </h2>
        </div>

        <div ref={viewRef} className="hrh-view">
          <div className="hrh-scene">
            <div
              ref={groupRef}
              className="hrh-group"
              aria-hidden="true"
              style={{ visibility: "hidden" }}
            >
              <div ref={screwRef} className="hrh-screw">
                {ribbon.flatMap((src, i) =>
                  Array.from({ length: slicesPerCard * 2 }, (_, j) => (
                    <div
                      key={i + "-" + j}
                      className="hrh-slice"
                      style={{ backgroundImage: 'url("' + src + '")' }}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        <div ref={gridRef} className="hrh-grid" aria-hidden="true">
          {tiles.map((src, i) => (
            <div key={i} className="hrh-card">
              <div className="hrh-card-img">
                <img
                  src={src}
                  alt=""
                  width={CARD_W}
                  height={CARD_H}
                  draggable={false}
                />
              </div>
            </div>
          ))}
        </div>

        {/* the same facts as text, for screen readers */}
        <ul className="hrh-sr">
          {items.map((it) => (
            <li key={it.label}>
              {it.value} {it.label}. {it.detail}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}