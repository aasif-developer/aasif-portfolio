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
  titleMove: [0.42, 0.56], // title slides from the middle up to sit over the grid
  helix: [0.0, 0.65],
  grid: [0.54, 0.62],
  gridStagger: 0.02,
  calmIn: [0.42, 0.58],
};

/* Cards per helix turn, slices per card, rise per turn, tilts. */
const HELIX = { perTurn: 7, slices: 4, pitch: 1.34, tiltZ: -17, tiltX: -9 };

/* Phones draw each card as one flat piece: far fewer 3D layers. */
const SLICES =
  typeof window !== "undefined" && window.innerWidth < 720 ? 1 : HELIX.slices;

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
  ".hrh-title{position:absolute;left:0;right:0;top:0;z-index:0;will-change:transform;display:flex;flex-direction:column;align-items:center;gap:14px;padding:0 16px;text-align:center}",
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
  screens = 2.2,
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
      (_, i) => urls[(i + 3 * Math.floor(i / 6)) % urls.length]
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
    const S = SLICES;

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
      // and stays as the heading of the grid
      const moveT = calm
        ? 1
        : easeInOut(seg(p, PHASE.titleMove[0], PHASE.titleMove[1]));
      const titleY = L.titleCenter + (L.titleTop - L.titleCenter) * moveT;
      title.style.transform = "translateY(" + px(titleY) + ")";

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
          "deg) translateY(" +
          px(screwY) +
          ")";
        // shading is desktop only: changing filters is slow on phones
        for (let k = 0; !L.mobile && k < slices.length; k++) {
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
      const baseY = L.gridY;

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
        // phones scale with transform below; resizing every frame is slow
        if (!L.mobile) {
          img.style.width = px(w);
          img.style.height = px(h);
          el.style.width = px(w);
        }
        el.style.opacity = String(Math.min(1, t * 3));
        img.style.filter =
          !L.mobile && k > 0.01 ? "blur(" + (k * 7).toFixed(2) + "px)" : "";
        el.style.transform =
          "translate(" +
          px(L.mobile ? x + (w - L.tw) / 2 : x) +
          "," +
          px(y) +
          ") perspective(" +
          px(L.persp) +
          ") rotateX(" +
          (k * 16).toFixed(2) +
          "deg)" +
          (L.mobile ? " scale(" + grow.toFixed(3) + ")" : "");
      }
    };

    const layout = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      if (!W || !H) return;
      L.W = W;
      L.H = H;
      const mobile = W < 720;
      L.mobile = mobile;
      const g = Math.max(16, Math.min(32, W * 0.022));
      L.g = g;

      // helix
      const U = Math.max(Math.min(W, H * 1.6), H * 0.62);
      // phones: 6 cards per turn makes a tighter ring, so the cards can be
      // larger while the helix still fits the screen
      const perTurn = mobile ? 6 : HELIX.perTurn;
      // (phones skip the height-based cap, which kept the cards at about 160px)
      L.cw = mobile ? W * 0.8 : Math.min(U * 0.4, W * 0.34);
      // phones: ring stays upright and centred (a sideways lean pushes it off
      // the narrow screen) and is tipped toward the camera so its depth shows
      L.tiltZ = mobile ? -9 : HELIX.tiltZ;
      L.tiltX = mobile ? -14 : HELIX.tiltX;
      L.shiftX = mobile ? 0 : -W * 0.04;
      L.ch = L.cw / 1.5;
      L.dTheta = (Math.PI * 2) / perTurn;
      L.R = L.cw / L.dTheta;
      L.pitch = L.ch * HELIX.pitch;
      L.persp = U * (mobile ? 1.0 : 1.05);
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
          px(L.R * Math.cos(L.dTheta / S / 2)) +
          ") skewY(" +
          (-skew).toFixed(3) +
          "deg)" +
          (back ? " translateX(" + px(sw + 2) + ") rotateY(180deg)" : "");
      }

      // title: measured, so the grid can sit right under it
      L.titleH = title.offsetHeight;
      L.titleTop = mobile ? 10 : g * 0.5;
      L.titleCenter = H * 0.4 - L.titleH / 2;

      // grid: 3 columns on desktop, 2 on phones, shrunk to fit under the title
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
      const left = (W - (cols * tw + (cols - 1) * gx)) / 2;
      L.cols = cols;
      L.tw = tw;
      L.th = th;
      L.gridH = rows * th + (rows - 1) * gy;
      L.gridY = top + Math.max(0, (availH - L.gridH) / 2);
      L.slot = tiles.map((_, i) => ({
        x: left + (i % cols) * (tw + gx),
        y: Math.floor(i / cols) * (th + gy),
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
    let drawn = -1;
    const tick = (now) => {
      const dt = Math.min(64, now - last);
      last = now;
      goal = target();
      // phones follow the finger directly, with no extra easing delay
      if (reduced || L.mobile) cur = goal;
      else {
        const k = 1 - Math.exp(-dt / 110);
        cur += (goal - cur) * k;
        if (Math.abs(goal - cur) < 0.00005) cur = goal;
      }
      // redraw only when the position changed
      if (cur !== drawn) {
        drawn = cur;
        draw();
      }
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
                  Array.from({ length: SLICES * 2 }, (_, j) => (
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