// The hero sketch: a pencil draws a rail line running into a city, architect style, then leaves.
// Canvas 2D, no dependencies. The finished drawing stays. "Draw it again" replays it.
// Reduced motion gets the finished drawing with no pencil. Any error falls back to the photo.

type Pt = [number, number];
type RGB = [number, number, number];
interface Stroke { pts: Pt[]; w: number; color: RGB; alpha: number; over: number; flick?: boolean; soft?: boolean }
interface Sub { pts: Pt[]; press: number[]; w: number; alpha: number; color: RGB }
type Action =
  | { type: 'move'; from: Pt; to: Pt; dur: number }
  | { type: 'draw'; subs: Sub[]; len: number; speedMul: number };
interface View { x: number; y: number; w: number; h: number }

const W = 1400, H = 760, G = 620;                       // world size and the horizon
const WIDE: View = { x: 0, y: 130, w: W, h: H - 130 };  // desktop: the whole scene (empty sky cropped); the view is widened to the screen edges at runtime
const TIGHT: View = { x: 640, y: 118, w: 760, h: 642 }; // small screens: just the city
const INK: RGB = [24, 36, 60];
const WINE: RGB = [110, 26, 45];
const DRAW_SECONDS = 8;

function rng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function arc(cx: number, cy: number, r: number, a0: number, a1: number, n = 14): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * (i / n); pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  return pts;
}

// ---------- the drawing ----------
function scene(): Stroke[] {
  const S: Stroke[] = [];
  const line = (pts: Pt[], o: Partial<Stroke> = {}) => S.push({ pts, w: 1.5, color: INK, alpha: 0.9, over: 5, ...o });

  // the horizon: one long stroke across the whole page, gone over once more
  line([[-900, G], [2300, G]], { w: 2.1, over: 0, color: WINE });            // runs off both edges of the screen
  line([[-860, G + 5], [2260, G + 4]], { w: 1, alpha: 0.45, over: 0, color: WINE });

  // a freight train on the horizon, heading for the city
  for (let i = 0; i < 5; i++) {
    const x = 44 + i * 94;
    line([[x, G - 8], [x, G - 40], [x + 84, G - 40], [x + 84, G - 8], [x, G - 8]], { w: 1.4, over: 3, color: WINE });
    line([[x + 30, G - 38], [x + 30, G - 10]], { w: 0.9, alpha: 0.55, over: 0, flick: true, color: WINE });
    line([[x + 54, G - 38], [x + 54, G - 10]], { w: 0.9, alpha: 0.55, over: 0, flick: true, color: WINE });
    line(arc(x + 18, G - 5, 5, 0, Math.PI * 2, 10), { w: 1, over: 0, soft: true });
    line(arc(x + 66, G - 5, 5, 0, Math.PI * 2, 10), { w: 1, over: 0, soft: true });
    line([[x + 84, G - 16], [x + 94, G - 16]], { w: 1, alpha: 0.6, over: 0, flick: true });
  }
  const lx = 44 + 5 * 94; // the locomotive
  line([[lx, G - 8], [lx, G - 38], [lx + 62, G - 38], [lx + 62, G - 54], [lx + 96, G - 54], [lx + 96, G - 30], [lx + 116, G - 30], [lx + 116, G - 8], [lx, G - 8]], { w: 1.6, over: 3, color: WINE });
  line([[lx + 70, G - 48], [lx + 88, G - 48], [lx + 88, G - 36], [lx + 70, G - 36], [lx + 70, G - 48]], { w: 1, alpha: 0.75, over: 2, color: WINE });
  for (const wx of [lx + 16, lx + 44, lx + 84, lx + 104]) line(arc(wx, G - 5, 5, 0, Math.PI * 2, 10), { w: 1, over: 0, soft: true });
  for (let y = G - 34; y < G - 12; y += 7) line([[lx + 8, y], [lx + 54, y]], { w: 0.8, alpha: 0.5, over: 0, flick: true, color: WINE });

  // the city, drawn in its own coordinates and set down at the right of the page
  const sc = 0.93, ox = 495;
  const P = (x: number, y: number): Pt => [ox + x * sc, G - (468 - y) * sc];
  const city = (pts: Pt[], o: Partial<Stroke> = {}) => line(pts.map(([x, y]) => P(x, y)), o);
  const cityArc = (cx: number, cy: number, r: number, a0: number, a1: number, n: number, o: Partial<Stroke>) => { const [X, Y] = P(cx, cy); line(arc(X, Y, r * sc, a0, a1, n), o); };

  city([[196, 468], [196, 196], [206, 196], [206, 170], [234, 170], [234, 196], [244, 196], [244, 468]]); // slim tower, stepped top
  city([[220, 170], [220, 128]], { w: 1.1 });
  city([[272, 468], [272, 214]]); city([[346, 214], [346, 468]]);                                          // the rounded crown
  cityArc(309, 214, 37, Math.PI, Math.PI * 2, 16, { over: 0 });
  cityArc(309, 214, 27, Math.PI * 1.08, Math.PI * 1.92, 12, { w: 1, alpha: 0.55, over: 0 });
  city([[272, 236], [346, 236]], { w: 1, alpha: 0.6 });
  city([[382, 468], [370, 156], [370, 140], [384, 140], [384, 124], [430, 124], [430, 140], [444, 140], [444, 156], [432, 468]]); // widens as it rises
  city([[394, 124], [394, 108], [420, 108], [420, 124]], { w: 1.1, alpha: 0.8 });
  city([[472, 468], [472, 150], [482, 150], [482, 120], [492, 120], [492, 94], [502, 94], [502, 72], [511, 72], [511, 54], [521, 38]], { w: 1.8 }); // the tall one
  city([[521, 38], [531, 54], [531, 72], [540, 72], [540, 94], [550, 94], [550, 120], [560, 120], [560, 150], [570, 150], [570, 468]], { w: 1.8 });
  city([[521, 38], [521, 8]], { w: 1.2, over: 2 });
  for (const x of [497, 509, 521, 533, 545]) city([[x, 150], [x, x === 521 ? 60 : 98 + Math.abs(521 - x) * 0.9]], { w: 0.9, alpha: 0.5, over: 2, flick: true });
  city([[604, 468], [604, 122], [642, 122], [684, 170], [684, 468]]);                                       // the slanted crown
  city([[616, 136], [638, 136], [668, 170], [616, 170], [616, 136]], { w: 1.1, alpha: 0.75, over: 3 });
  city([[706, 468], [706, 250], [764, 250], [764, 468]]);
  city([[720, 250], [720, 234], [750, 234], [750, 250]], { w: 1.1, alpha: 0.7 });
  city([[786, 468], [786, 232], [810, 190], [834, 232], [834, 468]]);                                       // the spire
  city([[810, 190], [810, 150]], { w: 1.1, over: 2 });
  city([[856, 468], [856, 330], [912, 330], [912, 468]]);
  city([[912, 468], [912, 382], [962, 366], [962, 468]]);

  const bands = (x0: number, x1: number, y0: number, y1: number, step: number) => { for (let y = y0; y < y1; y += step) city([[x0 + 5, y], [x1 - 5, y]], { w: 0.8, alpha: 0.42, over: 0, flick: true }); };
  bands(472, 570, 176, 458, 26); bands(604, 684, 196, 458, 28); bands(272, 346, 258, 458, 28); bands(196, 244, 214, 458, 30); bands(706, 764, 270, 458, 30);

  // shade: the burgundy pencil
  const hatch = (x0: number, x1: number, y0: number, y1: number) => { for (let y = y0; y < y1; y += 10) city([[x0, y + 12], [x1, y]], { w: 1.2, color: WINE, alpha: 0.72, over: 0, flick: true }); };
  hatch(540, 568, 160, 454); hatch(660, 682, 186, 454); hatch(326, 344, 246, 454); hatch(424, 440, 170, 454); hatch(818, 832, 240, 454);

  // the yard in the foreground: tracks running out toward the viewer
  const T = (x: number, t: number): Pt => [ox + x * sc, G + 8 + (H - 30 - G) * t];
  line([T(430, 0), T(250, 1)], { w: 1.3, alpha: 0.8, over: 0, color: WINE }); line([T(470, 0), T(350, 1)], { w: 1.3, alpha: 0.8, over: 0, color: WINE });
  line([T(560, 0), T(650, 1)], { w: 1.3, alpha: 0.8, over: 0, color: WINE }); line([T(600, 0), T(760, 1)], { w: 1.3, alpha: 0.8, over: 0, color: WINE });
  for (let i = 0; i < 6; i++) { const t = 0.12 + i * 0.16; line([T(430 - 180 * t - 8, t), T(470 - 120 * t + 8, t)], { w: 0.9, alpha: 0.45, over: 0, flick: true }); line([T(560 + 90 * t - 8, t), T(600 + 160 * t + 8, t)], { w: 0.9, alpha: 0.45, over: 0, flick: true }); }

  // trees along the base, and two clouds
  const tree = (cx: number, r: number) => { const [X] = P(cx, 468); line([...arc(X, G - r * 0.9, r, Math.PI * 0.9, Math.PI * 2.4, 12), ...arc(X + r * 1.2, G - r * 0.8, r * 0.85, Math.PI * 1.1, Math.PI * 2.1, 10)], { w: 1, alpha: 0.6, over: 0, soft: true }); };
  tree(160, 12); tree(356, 9); tree(584, 9); tree(690, 8); tree(842, 9); tree(972, 11);
  const cloud = (cx: number, cy: number, k: number, a: number) => line([...arc(cx, cy, 22 * k, Math.PI, Math.PI * 1.9, 8), ...arc(cx + 36 * k, cy - 12 * k, 28 * k, Math.PI * 1.1, Math.PI * 1.95, 9), ...arc(cx + 78 * k, cy + 2 * k, 20 * k, Math.PI * 1.2, Math.PI * 2.05, 8)], { w: 1, alpha: a, over: 0, soft: true });
  cloud(700, 250, 1, 0.4); cloud(1240, 210, 0.9, 0.35);
  return S;
}

// Break the drawing into pencil actions: hand-wobbled sub-strokes and the moves between them.
function plan(strokes: Stroke[]) {
  const rand = rng(20260918);
  const actions: Action[] = [];
  let at: Pt | null = null, total = 0;
  for (const st of strokes) {
    const segs: Pt[][] = st.soft ? [st.pts] : st.pts.slice(0, -1).map((p, i) => [p, st.pts[i + 1]]);
    for (const seg of segs) {
      const passes = st.flick || st.soft ? 1 : 2; // outlines get a second, fainter line
      const subs: Sub[] = [];
      for (let pass = 0; pass < passes; pass++) {
        let pts: Pt[] = seg;
        if (!st.soft) {
          const [a, b] = seg; const dx = b[0] - a[0], dy = b[1] - a[1]; const len = Math.hypot(dx, dy) || 1;
          const o = len > 26 ? st.over * (0.5 + rand()) : 0; // architect's overshoot at the corners
          const ux = dx / len, uy = dy / len;
          const A: Pt = [a[0] - ux * o, a[1] - uy * o], B: Pt = [b[0] + ux * o, b[1] + uy * o];
          const L = len + 2 * o, n = Math.max(2, Math.ceil(L / 4));
          const amp = Math.min(1.5, 0.5 + L / 320) * (pass ? 1.25 : 1), f1 = 0.018 + rand() * 0.02, f2 = 0.06 + rand() * 0.05, p1 = rand() * 6.3, p2 = rand() * 6.3;
          const bow = (rand() - 0.5) * Math.min(3, L / 90);
          pts = [];
          for (let i = 0; i <= n; i++) {
            const t = i / n, s = t * L;
            const off = amp * (0.7 * Math.sin(f1 * s + p1) + 0.3 * Math.sin(f2 * s + p2)) + bow * Math.sin(Math.PI * t) + (pass ? 0.9 : 0);
            pts.push([A[0] + (B[0] - A[0]) * t - uy * off, A[1] + (B[1] - A[1]) * t + ux * off]);
          }
        } else {
          pts = seg.map(([x, y]): Pt => [x + (rand() - 0.5) * 1.6, y + (rand() - 0.5) * 1.6]);
        }
        const press = pts.map((_, i) => { const t = i / (pts.length - 1); const taper = Math.min(1, t * 9, (1 - t) * 9); return (0.62 + 0.38 * Math.sin(i * 0.9 + rand() * 2)) * (0.35 + 0.65 * taper); });
        subs.push({ pts, press, w: st.w * (pass ? 0.7 : 1), alpha: st.alpha * (pass ? 0.42 : 1), color: st.color });
      }
      const main = subs[0];
      let len = 0; for (let i = 1; i < main.pts.length; i++) len += Math.hypot(main.pts[i][0] - main.pts[i - 1][0], main.pts[i][1] - main.pts[i - 1][1]);
      const start = main.pts[0];
      if (at) {
        const gap = Math.hypot(start[0] - at[0], start[1] - at[1]);
        if (gap > 7) actions.push({ type: 'move', from: at, to: start, dur: st.flick ? 0.035 + gap / 9000 : Math.min(0.26, 0.07 + gap / 2600) });
      }
      actions.push({ type: 'draw', subs, len, speedMul: st.flick ? 1.7 : 1 });
      total += len / (st.flick ? 1.7 : 1);
      at = main.pts[main.pts.length - 1];
    }
  }
  return { actions, total };
}

// ---------- rendering ----------
function drawSegment(ctx: CanvasRenderingContext2D, sub: Sub, i: number, s: number, v: View) {
  const [x0, y0] = sub.pts[i - 1], [x1, y1] = sub.pts[i];
  const a = Math.min(1, sub.alpha * sub.press[i] * 1.25);
  ctx.strokeStyle = `rgba(${sub.color[0]},${sub.color[1]},${sub.color[2]},${a.toFixed(3)})`;
  ctx.lineWidth = Math.max(0.9, sub.w * s * 1.3);
  ctx.beginPath(); ctx.moveTo((x0 - v.x) * s, (y0 - v.y) * s); ctx.lineTo((x1 - v.x) * s, (y1 - v.y) * s); ctx.stroke();
}

function drawPencil(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, lift: number, tilt: number, fade: number) {
  const L = Math.max(104, 150 * s), R = Math.max(5.5, 7.4 * s);
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.fillStyle = 'rgba(20,30,50,0.16)'; // contact shadow on the paper
  ctx.beginPath(); ctx.ellipse(x + lift * 0.9, y + lift * 0.5, R * (1.1 + lift * 0.05), R * 0.42, 0, 0, Math.PI * 2); ctx.fill();
  ctx.translate(x, y - lift);
  ctx.rotate(-Math.PI / 2 + 0.62 + tilt); // held in a right hand
  const tip = R * 1.1, wood = R * 3.2;
  ctx.fillStyle = '#1B2436'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(tip, -R * 0.34); ctx.lineTo(tip, R * 0.34); ctx.closePath(); ctx.fill();
  const wg = ctx.createLinearGradient(0, -R, 0, R); wg.addColorStop(0, '#F2D9B5'); wg.addColorStop(0.55, '#E3BF8E'); wg.addColorStop(1, '#C79F6C');
  ctx.fillStyle = wg; ctx.beginPath(); ctx.moveTo(tip, -R * 0.34); ctx.lineTo(wood, -R); ctx.lineTo(wood, R); ctx.lineTo(tip, R * 0.34); ctx.closePath(); ctx.fill();
  const body = L - wood - R * 3.4; // hex body in burgundy lacquer: three faces catch the light differently
  ctx.fillStyle = '#8A2439'; ctx.fillRect(wood, -R, body, R * 0.7);
  ctx.fillStyle = '#6E1A2D'; ctx.fillRect(wood, -R * 0.3, body, R * 0.75);
  ctx.fillStyle = '#521221'; ctx.fillRect(wood, R * 0.45, body, R * 0.55);
  ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(wood, -R * 0.82, body, R * 0.16);
  ctx.fillStyle = '#E3BF8E';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(wood, -R + R * (0.33 + i * 0.67), R * 0.34, -Math.PI / 2, Math.PI / 2); ctx.fill(); }
  const fx = wood + body;
  const fg = ctx.createLinearGradient(0, -R, 0, R); fg.addColorStop(0, '#EEF1F5'); fg.addColorStop(0.5, '#B9C0CB'); fg.addColorStop(1, '#8C95A3');
  ctx.fillStyle = fg; ctx.fillRect(fx, -R * 1.04, R * 1.7, R * 2.08);
  ctx.fillStyle = 'rgba(40,50,70,0.35)'; ctx.fillRect(fx + R * 0.45, -R * 1.04, R * 0.14, R * 2.08); ctx.fillRect(fx + R * 1.05, -R * 1.04, R * 0.14, R * 2.08);
  ctx.fillStyle = '#0B1F3F'; ctx.beginPath(); ctx.roundRect(fx + R * 1.7, -R * 0.96, R * 1.7, R * 1.92, [0, R * 0.7, R * 0.7, 0]); ctx.fill();
  ctx.restore();
}

export function mountSketch(fig: HTMLElement) {
  const canvas = fig.querySelector('canvas');
  const replay = fig.querySelector<HTMLButtonElement>('.sketch-replay');
  const fallback = () => { fig.classList.add('sketch-failed'); };
  if (!canvas || !canvas.getContext) return fallback();
  const ctx = canvas.getContext('2d')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow = matchMedia('(max-width: 1100px)');
  const { actions, total } = plan(scene());
  const speed = total / DRAW_SECONDS; // drawing units per second

  let paper: HTMLCanvasElement, pctx: CanvasRenderingContext2D, s = 1, dpr = 1, raf = 0, running = false, v: View = WIDE;

  function size() {
    const c = canvas!;
    const cw = c.clientWidth || fig.clientWidth; if (!cw) return false;
    if (narrow.matches) { v = TIGHT; s = cw / v.w; }
    else {
      // The drawing keeps the scale of the 1240 grid, and the view simply widens until it reaches the screen edges.
      const stage = fig.parentElement!; const cs = getComputedStyle(stage);
      const gridW = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      s = gridW / WIDE.w;
      const extra = Math.max(0, (cw - gridW) / 2) / s;
      v = { x: WIDE.x - extra, y: WIDE.y, w: WIDE.w + extra * 2, h: WIDE.h };
    }
    c.style.height = `${Math.round(v.h * s)}px`;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.round(cw * dpr); c.height = Math.round(v.h * s * dpr);
    paper = document.createElement('canvas'); paper.width = c.width; paper.height = c.height;
    pctx = paper.getContext('2d')!; pctx.setTransform(dpr, 0, 0, dpr, 0, 0); pctx.lineCap = 'round'; pctx.lineJoin = 'round';
    return true;
  }
  function blit() { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas!.width, canvas!.height); ctx.drawImage(paper, 0, 0); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function finish() {
    cancelAnimationFrame(raf); running = false;
    if (!size()) return;
    for (const a of actions) if (a.type === 'draw') for (const sub of a.subs) for (let i = 1; i < sub.pts.length; i++) drawSegment(pctx, sub, i, s, v);
    blit(); fig.classList.add('sketch-done'); if (replay && !reduced) replay.hidden = false;
  }

  function run() {
    cancelAnimationFrame(raf);
    if (!size()) return;
    fig.classList.remove('sketch-done'); if (replay) replay.hidden = true;
    running = true;
    const first = actions[0];
    let idx = 0, prog = 0, last = 0, pen: Pt = first.type === 'draw' ? first.subs[0].pts[0] : [0, 0], lift = 10, tilt = 0, outT = 0;
    const drawn = actions.map((a) => (a.type === 'draw' ? a.subs.map(() => 1) : []));
    const frame = (now: number) => {
      try {
        const dt = Math.min(0.4, last ? (now - last) / 1000 : 0.016); last = now; // time-based, so slow frame rates still finish on schedule
        let budget = dt;
        while (budget > 0 && idx < actions.length) {
          const a = actions[idx];
          if (a.type === 'move') {
            const use = Math.min(a.dur - prog, budget); prog += use; budget -= use;
            const t = prog / a.dur, e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
            pen = [a.from[0] + (a.to[0] - a.from[0]) * e, a.from[1] + (a.to[1] - a.from[1]) * e];
            lift = 9 * Math.sin(Math.PI * t) * Math.min(1, a.dur / 0.1);
            if (prog >= a.dur - 1e-6) { idx++; prog = 0; }
          } else {
            const need = (a.len - prog) / (speed * a.speedMul), use = Math.min(need, budget);
            prog += use * speed * a.speedMul; budget -= use; lift = 0;
            const frac = a.len ? Math.min(1, prog / a.len) : 1;
            a.subs.forEach((sub, k) => {
              const upto = Math.max(1, Math.round(frac * (sub.pts.length - 1)));
              for (let i = drawn[idx][k]; i <= upto; i++) drawSegment(pctx, sub, i, s, v);
              drawn[idx][k] = upto + 1;
              if (k === 0) { const p = sub.pts[upto], q = sub.pts[Math.max(0, upto - 2)]; pen = p; tilt += ((Math.atan2(p[1] - q[1], p[0] - q[0]) > 0 ? 0.05 : -0.05) - tilt) * 0.15; }
            });
            if (frac >= 1) { idx++; prog = 0; }
          }
        }
        blit();
        const px = (pen[0] - v.x) * s, py = (pen[1] - v.y) * s;
        if (idx < actions.length) {
          drawPencil(ctx, px, py, s, lift, tilt, 1);
          raf = requestAnimationFrame(frame);
        } else if (outT < 1) {
          outT = Math.min(1, outT + dt / 0.7); const e = outT * outT;
          drawPencil(ctx, px + 190 * e * s, py + 40 * e * s, s, 10 + 30 * e, tilt + 0.25 * e, 1 - e);
          raf = requestAnimationFrame(frame);
        } else {
          running = false; fig.classList.add('sketch-done'); if (replay) replay.hidden = false;
        }
      } catch (err) { cancelAnimationFrame(raf); running = false; try { finish(); } catch (e2) { fallback(); } }
    };
    raf = requestAnimationFrame(frame);
  }

  try {
    fig.classList.add('sketch-live');
    if (reduced) finish(); else setTimeout(run, 350);
  } catch (err) { return fallback(); }

  replay?.addEventListener('click', run);
  let rw = canvas.clientWidth, rt = 0;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = window.setTimeout(() => { if (Math.abs(canvas.clientWidth - rw) < 2) return; rw = canvas.clientWidth; try { finish(); } catch (e) { fallback(); } }, 160);
  });
  // watchdog, the same guard owenspain.com uses: if nothing finished, show the drawing anyway
  window.setTimeout(() => { if (!fig.classList.contains('sketch-done') && !running) { try { finish(); } catch (e) { fallback(); } } }, 14000);
}
