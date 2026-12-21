import * as React from "react";
import { highlights as defaultItems } from "./aboutData";

/**
 * QuickGlanceRibbon
 *
 * Scroll story for the "Quick Glance" stats, on top of the fixed MeteorGrid:
 *   1. the stage pins, the title "Beyond the Code." is shown
 *   2. a ribbon of stat cards, bent around a helix, rises and spins past
 *   3. the stat cards land one by one in a grid
 *
 * The cards are drawn on a canvas from `items` (value / label / detail),
 * so nothing has to be designed or exported by hand.
 *
 * Needs: React 18+, no other dependency. Put it in features/about/.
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
  titleOut: [0.3, 0.48],
  helix: [0.02, 0.62],
  grid: [0.53, 0.63],
  gridStagger: 0.026,
  gridScroll: [0.8, 1],
  calmOut: [0.04, 0.2],
  calmIn: [0.42, 0.58],
};

/* Cards per helix turn, slices per card, rise per turn, tilts. */
const HELIX = { perTurn: 7, slices: 4, pitch: 1.34, tiltZ: -17, tiltX: -9 };

const RIBBON_CARDS = 12; // cards on the ribbon (items repeat to fill it)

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

function gridScroll(p) {
  return easeInOut(seg(p, PHASE.gridScroll[0], PHASE.gridScroll[1]));
}

/* ---------------------------------------------------------------
   card drawing (canvas -> blob URL)
--------------------------------------------------------------- */

const CARD_W = 1200;
const CARD_H = 800;
const pad2 = (n) => String(n).padStart(2, "0");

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

function cardBlob(item, index, total, family) {
  const canvas = document.createElement("canvas");
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext("2d");

  const m = 36;
  const x = m;
  const y = m;
  const w = CARD_W - 2 * m;
  const h = CARD_H - 2 * m;
  const cx = CARD_W / 2;

  // white card with a soft shadow and a gold edge
  ctx.shadowColor = "rgba(60, 48, 25, 0.22)";
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = "rgba(255, 255, 255, 0.96)";
  roundRectPath(ctx, x, y, w, h, 64);
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.lineWidth = 5;
  ctx.strokeStyle = "rgba(184, 149, 90, 0.6)";
  ctx.stroke();

  // small counter, top right
  ctx.textAlign = "right";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#8f6f33";
  ctx.font = `700 34px ${family}`;
  ctx.fillText(`${pad2(index + 1)} / ${pad2(total)}`, x + w - 56, y + 86);

  ctx.textAlign = "center";

  // big gold number
  fitFont(ctx, item.value, 800, 260, w - 160, family);
  const gold = ctx.createLinearGradient(cx - 300, 0, cx + 300, 0);
  gold.addColorStop(0, "#a8803a");
  gold.addColorStop(0.5, "#c9a45c");
  gold.addColorStop(1, "#8f6f33");
  ctx.fillStyle = gold;
  const numberY = y + h * 0.46;
  ctx.fillText(item.value, cx, numberY);

  // label
  fitFont(ctx, item.label, 700, 68, w - 160, family);
  ctx.fillStyle = "#26221b";
  ctx.fillText(item.label, cx, numberY + 112);

  // detail
  if ("letterSpacing" in ctx) ctx.letterSpacing = "3px";
  fitFont(ctx, item.detail || "", 600, 40, w - 160, family);
  ctx.fillStyle = "#4f493d";
  ctx.fillText((item.detail || "").toUpperCase(), cx, numberY + 192);
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";

  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}

/* ---------------------------------------------------------------
   styles
--------------------------------------------------------------- */

const CSS = [
  ".hrh-root{position:relative;width:100%;isolation:isolate}",
  ".hrh-root img{max-width:none;display:block}",
  ".hrh-stage{position:sticky;overflow:hidden;width:100%;pointer-events:none}",
  ".hrh-title{position:absolute;left:0;right:0;top:12%;z-index:6;display:flex;flex-direction:column;align-items:center;gap:12px;padding:0 16px;text-align:center}",
  ".hrh-eyebrow{padding:4px 14px;border:1px solid var(--home-backing-edge,rgba(184,149,90,.55));border-radius:999px;background:var(--home-backing,rgba(255,255,255,.75));color:var(--home-accent-dark,#8f6f33);font-size:12px;font-weight:700;letter-spacing:2px;line-height:1.6;text-transform:uppercase}",
  ".hrh-h{margin:0;padding:6px 20px;border:1px solid var(--home-backing-edge,rgba(184,149,90,.55));border-radius:12px;background:var(--home-backing,rgba(255,255,255,.75));color:var(--home-text,#26221b);font-size:clamp(30px,5vw,56px);font-weight:800;line-height:1.15;letter-spacing:-1px}",
  ".hrh-h span{color:var(--home-accent-dark,#8f6f33)}",
  ".hrh-view{position:absolute;inset:0;perspective-origin:50% 50%}",
  ".hrh-scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}",
  ".hrh-screw,.hrh-group{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d}",
  ".hrh-slice{position:absolute;left:0;top:0;transform-origin:0 0;background-repeat:no-repeat;backface-visibility:hidden}",
  ".hrh-grid{position:absolute;inset:0;z-index:5;pointer-events:none}",
  ".hrh-card{position:absolute;left:0;top:0;opacity:0}",
  ".hrh-card-img{position:relative;overflow:visible}",
  ".hrh-card-img img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:fill}",
  ".hrh-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",
  ".hrh-grid-title{position:absolute;top:3.5%;left:0;right:0;z-index:6;display:flex;flex-direction:column;align-items:center;gap:10px;padding:0 16px;text-align:center;opacity:0;pointer-events:none}",
  "@media (max-width:719px){.hrh-title{top:8%;gap:9px;padding:0 12px}.hrh-grid-title{top:3%;gap:7px;padding:0 10px}.hrh-h{font-size:clamp(27px,7.2vw,38px);padding:6px 12px;letter-spacing:-.7px}.hrh-eyebrow{font-size:10px;letter-spacing:1.5px;padding:4px 11px}}",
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
  screens = 2,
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
  const gridTitleRef = React.useRef(null);
  const gridRef = React.useRef(null);

  const [urls, setUrls] = React.useState([]);
  const [reduced, setReduced] = React.useState(false);
  const [navH, setNavH] = React.useState(
    typeof topOffset === "number" ? topOffset : 0
  );

  const itemsKey = JSON.stringify(items);

  // ribbon: items repeated to RIBBON_CARDS cards, reversed like the demo
  const ribbon = React.useMemo(() => {
    if (!urls.length) return [];
    return Array.from(
      { length: RIBBON_CARDS },
      (_, i) => urls[i % urls.length]
    ).reverse();
  }, [urls]);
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
    window.addEventListener("resize", measure);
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

  // draw the cards once the page fonts are ready
  React.useEffect(() => {
    setReduced(prefersReduced());
    let live = true;
    const made = [];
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
        const blob = await cardBlob(items[i], i, items.length, family);
        if (!live) return;
        const url = URL.createObjectURL(blob);
        made.push(url);
        list.push(url);
      }
      if (live) setUrls(list);
    };
    build();
    return () => {
      live = false;
      made.forEach((u) => URL.revokeObjectURL(u));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemsKey]);

  // the scroll engine
  React.useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const view = viewRef.current;
    const group = groupRef.current;
    const screw = screwRef.current;
    const title = titleRef.current;
    const gridTitle = gridTitleRef.current;
    const grid = gridRef.current;
    if (
      !urls.length ||
      !root ||
      !stage ||
      !view ||
      !group ||
      !screw ||
            !title ||
      !gridTitle ||
      !grid
    )
      return undefined;

    const slices = Array.from(screw.children);
    const cards = Array.from(grid.children);
    const n = ribbon.length;
    const S = HELIX.slices;

    const L = {
      W: 0,
      H: 0,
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
      top: 0,
      g: 0,
      titleSpace: 0,
    };

    let cur = 0;
    let goal = 0;
    const shade = new Float32Array(slices.length).fill(-1);

    const draw = (force) => {
      const p = cur;
      const { W, H } = L;
      if (!W) return;
      const calm = reduced;

      // title fades and lifts as the ribbon takes over
      const tT = calm
        ? seg(p, PHASE.calmOut[0], PHASE.calmOut[1])
        : seg(p, PHASE.titleOut[0], PHASE.titleOut[1]);
      title.style.opacity = String(1 - tT);
      title.style.transform = "translateY(" + px(-tT * 24) + ")";
      // Bring the section heading back as the final grid arrives.
      const gridTitleT = easeOut(
        seg(p, PHASE.grid[0], PHASE.grid[0] + 0.12)
      );
      gridTitle.style.opacity = String(gridTitleT);
      gridTitle.style.transform =
        "translateY(" + px((1 - gridTitleT) * 20) + ")";

      // helix
      const hx = helix(p);
      if (calm || hx.t <= 0 || hx.t >= 1) {
        group.style.visibility = "hidden";
      } else {
        group.style.visibility = "visible";
        const span = (L.pitch * ((n - 1) * L.dTheta)) / (Math.PI * 2);
        // Start the helix closer to the title so the opening scene does not feel empty.
        const reach = H * 0.3 + span * 0.45 + L.ch * 0.8;
        const rise = reach - hx.rise * 2 * reach;
        const phi = hx.spin;
        const screwY = -(L.pitch * phi) / (Math.PI * 2);
        const centre = -(span / 2) + screwY;
        group.style.transform =
          "translate3d(" +
          px(-W * 0.04) +
          "," +
          px(rise - centre) +
          "," +
          px(-L.R) +
          ") rotateZ(" +
          HELIX.tiltZ +
          "deg) rotateX(" +
          HELIX.tiltX +
          "deg)";
        screw.style.transform =
          "rotateY(" +
          ((phi * 180) / Math.PI).toFixed(3) +
          "deg) translateY(" +
          px(screwY) +
          ")";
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

      // grid
      const scrollY = gridScroll(p);
      const landY = H * 0.32;
      const titleSpace = L.titleSpace;
      const gridAvail = H - L.top - L.g - titleSpace;
      const endY =
        L.gridH <= gridAvail
          ? L.top + titleSpace + (gridAvail - L.gridH) / 2
          : H - L.g - L.gridH;
      const baseY = landY + (endY - landY) * scrollY;

      for (let i = 0; i < cards.length; i++) {
        const el = cards[i];
        const slot = L.slot[i];
        const t = calm
          ? seg(p, PHASE.calmIn[0], PHASE.calmIn[1])
          : gridCard(p, i);
        if (t <= 0) {
          el.style.opacity = "0";
          continue;
        }
        const img = el.firstElementChild;
        if (calm) {
          el.style.opacity = String(t);
          el.style.transform =
            "translate(" + px(slot.x) + "," + px(baseY + slot.y) + ")";
          img.style.width = px(L.tw);
          img.style.height = px(L.th);
          continue;
        }
        // arrive from the top edge: larger, tipped back, blurred
        const k = 1 - t;
        const grow = 1 + 0.4 * k;
        const w = L.tw * grow;
        const h = L.th * grow;
        // each card enters from its own side so none crosses a landed one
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
        img.style.width = px(w);
        img.style.height = px(h);
        el.style.width = px(w);
        el.style.opacity = String(Math.min(1, t * 3));
        img.style.filter = k > 0.01 ? "blur(" + (k * 7).toFixed(2) + "px)" : "";
        el.style.transform =
          "translate(" +
          px(x) +
          "," +
          px(y) +
          ") perspective(" +
          px(L.persp) +
          ") rotateX(" +
          (k * 16).toFixed(2) +
          "deg)";
      }
    };

    const layout = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      if (!W || !H) return;
      L.W = W;
      L.H = H;
      const mobile = W < 720;
      const g = Math.max(16, Math.min(32, W * 0.022));
      L.g = g;
      L.titleSpace = mobile
        ? Math.max(112, H * 0.17)
        : Math.max(132, H * 0.18);

      // helix
            const U = mobile
        ? W
        : Math.max(Math.min(W, H * 1.6), H * 0.62);

      L.cw = U * (mobile ? 0.46 : 0.4);
      L.ch = L.cw / 1.5;
      L.dTheta = (Math.PI * 2) / HELIX.perTurn;
      L.R = L.cw / L.dTheta;
      L.pitch = L.ch * HELIX.pitch;
      L.persp = U * 1.05;
      view.style.perspective = px(L.persp);

      const sw = 2 * L.R * Math.sin(L.dTheta / S / 2);
      const dy = (L.pitch * (L.dTheta / S)) / (Math.PI * 2);
      const skew = (Math.atan2(dy, sw) * 180) / Math.PI;
      // two faces per slice, both readable: the back one is turned round and
      // shows the mirror segment, so the ribbon never shows reversed text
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
        el.style.transform =
          "rotateY(" +
          ((a * 180) / Math.PI).toFixed(3) +
          "deg) translate3d(" +
          px(-sw / 2 - 1) +
          "," +
          px(y - L.ch / 2 + dy / 2) +
          "," +
          px(L.R) +
          ") skewY(" +
          (-skew).toFixed(3) +
          "deg)" +
          (back ? " translateX(" + px(sw + 2) + ") rotateY(180deg)" : "");
      }

      // grid: 3 columns on desktop, 2 on phones, never wider than 1180px
      const cols = mobile ? 2 : 3;
      const gx = mobile ? 8 : Math.round(g * 0.9);
      const gy = mobile ? 10 : Math.round(g * 0.9);
      const gridW = Math.min(W - 2 * g, 1180);
      const left = (W - gridW) / 2;
      L.cols = cols;
      L.tw = (gridW - (cols - 1) * gx) / cols;
      L.th = L.tw / 1.5;
      const rows = Math.ceil(tiles.length / cols);
      L.gridH = rows * L.th + (rows - 1) * gy;
      L.top = mobile ? 12 : g * 0.6;
      L.slot = tiles.map((_, i) => ({
        x: left + (i % cols) * (L.tw + gx),
        y: Math.floor(i / cols) * (L.th + gy),
      }));
      cards.forEach((c) => {
        const img = c.firstElementChild;
        img.style.width = px(L.tw);
        img.style.height = px(L.th);
        c.style.width = px(L.tw);
      });
      draw(true);
    };

    // scroll position of the pinned story, 0 to 1
    const target = () => {
      const r = root.getBoundingClientRect();
      const run = r.height - stage.offsetHeight;
      return run > 0 ? clamp01(-r.top / run) : 0;
    };

    let visible = true;
    let raf = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(64, now - last);
      last = now;
      goal = target();
      if (reduced) cur = goal;
      else {
        const k = 1 - Math.exp(-dt / 240);
        cur += (goal - cur) * k;
        if (Math.abs(goal - cur) < 0.00005) cur = goal;
      }
      draw();
      raf = visible ? requestAnimationFrame(tick) : 0;
    };

    // the loop sleeps while the section is off screen
    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1].isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(root);

    const ro = new ResizeObserver(() => layout());
    ro.observe(stage);
    layout();
    cur = target();
    draw(true);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urls, ribbon, tiles, reduced, navH]);

  const stageHeight = "calc(100svh - " + navH + "px)";

  return (
    <section
      ref={rootRef}
      className={"hrh-root" + (className ? " " + className : "")}
      style={{ height: "calc(" + stageHeight + " * " + (screens + 1) + ")" }}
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
                  Array.from({ length: HELIX.slices * 2 }, (_, j) => (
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
        <div
          ref={gridTitleRef}
          className="hrh-grid-title"
          aria-hidden="true"
        >
          <p className="hrh-eyebrow">{eyebrow}</p>
          <h2 className="hrh-h">
            {titleLead} <span>{titleAccent}</span>
          </h2>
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