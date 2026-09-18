// The hero sketch: a pencil draws a city skyline above a rail yard, architect style, then leaves.
// Canvas 2D, no dependencies. The finished drawing stays. Click "Draw it again" to replay.
// Reduced motion gets the finished drawing with no pencil. Any error falls back to the photo.

const W = 1000, H = 600, GROUND = 468;
const INK = [24, 36, 60];      // graphite, leaning navy
const WINE = [110, 26, 45];    // burgundy colored pencil

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// ---------- the drawing, in a 1000 x 600 space ----------
function arc(cx, cy, r, a0, a1, n = 14) {
  const pts = [];
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * (i / n); pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  return pts;
}
const G = GROUND;
function skyline() {
  const S = []; // { pts, w, color, alpha, over, flick, soft }
  const line = (pts, o = {}) => S.push({ pts, w: 1.5, color: INK, alpha: 0.9, over: 5, ...o });

  // ground: one long confident stroke, then a lighter second pass
  line([[18, G], [985, G]], { w: 1.9, over: 0 });
  line([[60, G + 5], [940, G + 4]], { w: 1, alpha: 0.4, over: 0 });

  // low blocks, far left
  line([[48, G], [48, 388], [112, 388], [112, G]]);
  line([[112, G], [112, 336], [172, 336], [172, G]]);
  line([[124, 336], [124, 322], [158, 322], [158, 336]], { w: 1.1, alpha: 0.7 });

  // The Vue: slim, stepped top, mast
  line([[196, G], [196, 196], [206, 196], [206, 170], [234, 170], [234, 196], [244, 196], [244, G]]);
  line([[220, 170], [220, 128]], { w: 1.1 });

  // One Wells Fargo Center: the rounded crown
  line([[272, G], [272, 214]]);
  line([[346, 214], [346, G]]);
  line(arc(309, 214, 37, Math.PI, Math.PI * 2, 16), { over: 0 });
  line(arc(309, 214, 27, Math.PI * 1.08, Math.PI * 1.92, 12), { w: 1, alpha: 0.55, over: 0 });
  line([[272, 236], [346, 236]], { w: 1, alpha: 0.6 });

  // Truist Center: widens as it rises, stepped deco crown
  line([[382, G], [370, 156], [370, 140], [384, 140], [384, 124], [430, 124], [430, 140], [444, 140], [444, 156], [432, G]]);
  line([[394, 124], [394, 108], [420, 108], [420, 124]], { w: 1.1, alpha: 0.8 });

  // Bank of America Corporate Center: the tall one, crown of setbacks and a spire
  line([[472, G], [472, 150], [482, 150], [482, 120], [492, 120], [492, 94], [502, 94], [502, 72], [511, 72], [511, 54], [521, 38]], { w: 1.8 });
  line([[521, 38], [531, 54], [531, 72], [540, 72], [540, 94], [550, 94], [550, 120], [560, 120], [560, 150], [570, 150], [570, G]], { w: 1.8 });
  line([[521, 38], [521, 8]], { w: 1.2, over: 2 });
  for (const x of [497, 509, 521, 533, 545]) line([[x, 150], [x, x === 521 ? 60 : 98 + Math.abs(521 - x) * 0.9]], { w: 0.9, alpha: 0.5, over: 2, flick: true });

  // Duke Energy Center: the slanted crown with its cut-out
  line([[604, G], [604, 122], [642, 122], [684, 170], [684, G]]);
  line([[616, 136], [638, 136], [668, 170], [616, 170], [616, 136]], { w: 1.1, alpha: 0.75, over: 3 });

  // mid blocks and the Carillon spire
  line([[706, G], [706, 250], [764, 250], [764, G]]);
  line([[720, 250], [720, 234], [750, 234], [750, 250]], { w: 1.1, alpha: 0.7 });
  line([[786, G], [786, 232], [810, 190], [834, 232], [834, G]]);
  line([[810, 190], [810, 150]], { w: 1.1, over: 2 });

  // low blocks, far right
  line([[856, G], [856, 330], [912, 330], [912, G]]);
  line([[912, G], [912, 382], [962, 366], [962, G]]);

  // window bands: quick horizontal flicks
  const bands = (x0, x1, y0, y1, step) => { for (let y = y0; y < y1; y += step) line([[x0 + 5, y], [x1 - 5, y]], { w: 0.8, alpha: 0.42, over: 0, flick: true }); };
  bands(472, 570, 176, G - 10, 26);
  bands(604, 684, 196, G - 10, 28);
  bands(272, 346, 258, G - 10, 28);
  bands(196, 244, 214, G - 10, 30);
  bands(706, 764, 270, G - 10, 30);

  // shade: burgundy hatching down the right side of the main towers
  const hatch = (x0, x1, y0, y1) => { for (let y = y0; y < y1; y += 10) line([[x0, y + 12], [x1, y]], { w: 1.15, color: WINE, alpha: 0.5, over: 0, flick: true }); };
  hatch(540, 568, 160, G - 14);
  hatch(660, 682, 186, G - 14);
  hatch(326, 344, 246, G - 14);
  hatch(424, 440, 170, G - 14);
  hatch(818, 832, 240, G - 14);

  // the rail yard in the foreground: tracks running out toward the viewer
  line([[430, G + 8], [250, H - 22]], { w: 1.2, alpha: 0.7, over: 0 });
  line([[470, G + 8], [350, H - 22]], { w: 1.2, alpha: 0.7, over: 0 });
  line([[560, G + 8], [650, H - 22]], { w: 1.2, alpha: 0.7, over: 0 });
  line([[600, G + 8], [760, H - 22]], { w: 1.2, alpha: 0.7, over: 0 });
  for (let i = 0; i < 6; i++) { const t = 0.12 + i * 0.16, y = G + 8 + (H - 30 - G) * t; line([[430 - 180 * t - 8, y], [470 - 120 * t + 8, y]], { w: 0.9, alpha: 0.45, over: 0, flick: true }); line([[560 + 90 * t - 8, y], [600 + 160 * t + 8, y]], { w: 0.9, alpha: 0.45, over: 0, flick: true }); }

  // trees at the base, loose loops
  const tree = (cx, r) => line([...arc(cx, G - r * 0.9, r, Math.PI * 0.9, Math.PI * 2.4, 12), ...arc(cx + r * 1.2, G - r * 0.8, r * 0.85, Math.PI * 1.1, Math.PI * 2.1, 10)], { w: 1, alpha: 0.6, over: 0, soft: true });
  tree(24, 13); tree(356, 9); tree(584, 9); tree(690, 8); tree(842, 9); tree(972, 11);

  // a cloud, and a burgundy rule under it all
  line([...arc(150, 120, 22, Math.PI, Math.PI * 1.9, 8), ...arc(186, 108, 28, Math.PI * 1.1, Math.PI * 1.95, 9), ...arc(228, 122, 20, Math.PI * 1.2, Math.PI * 2.05, 8)], { w: 1, alpha: 0.4, over: 0, soft: true });
  line([...arc(800, 96, 20, Math.PI, Math.PI * 1.9, 8), ...arc(834, 86, 25, Math.PI * 1.1, Math.PI * 2, 9)], { w: 1, alpha: 0.35, over: 0, soft: true });
  line([[330, H - 8], [670, H - 9]], { w: 1.6, color: WINE, alpha: 0.6, over: 0 });
  return S;
}

// Break the drawing into pencil actions: hand-wobbled sub-strokes and the moves between them.
function plan(strokes) {
  const rand = rng(20260918);
  const actions = [];
  let at = null, total = 0;
  for (const st of strokes) {
    const segs = st.soft ? [st.pts] : st.pts.slice(0, -1).map((p, i) => [p, st.pts[i + 1]]);
    for (const seg of segs) {
      const passes = st.flick || st.soft ? 1 : 2; // outlines get a second, fainter line
      const subs = [];
      for (let pass = 0; pass < passes; pass++) {
        let pts = seg;
        if (!st.soft) {
          const [a, b] = seg; const dx = b[0] - a[0], dy = b[1] - a[1]; const len = Math.hypot(dx, dy) || 1;
          const o = len > 26 ? st.over * (0.5 + rand()) : 0; // architect's overshoot at the corners
          const ux = dx / len, uy = dy / len;
          const A = [a[0] - ux * o, a[1] - uy * o], B = [b[0] + ux * o, b[1] + uy * o];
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
          pts = seg.map(([x, y]) => [x + (rand() - 0.5) * 1.6, y + (rand() - 0.5) * 1.6]);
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
function drawSegment(ctx, sub, i, s) {
  const [x0, y0] = sub.pts[i - 1], [x1, y1] = sub.pts[i];
  const a = Math.min(1, sub.alpha * sub.press[i] * 1.25);
  ctx.strokeStyle = `rgba(${sub.color[0]},${sub.color[1]},${sub.color[2]},${a.toFixed(3)})`;
  ctx.lineWidth = Math.max(0.9, sub.w * s * 1.55);
  ctx.beginPath(); ctx.moveTo(x0 * s, y0 * s); ctx.lineTo(x1 * s, y1 * s); ctx.stroke();
}

function drawPencil(ctx, x, y, s, lift, tilt, fade) {
  const L = Math.max(96, 176 * s), R = Math.max(5, 8.5 * s);
  ctx.save();
  ctx.globalAlpha = fade;
  // contact shadow on the paper
  ctx.fillStyle = 'rgba(20,30,50,0.16)';
  ctx.beginPath(); ctx.ellipse(x + lift * 0.9, y + lift * 0.5, R * (1.1 + lift * 0.05), R * 0.42, 0, 0, Math.PI * 2); ctx.fill();
  ctx.translate(x, y - lift);
  ctx.rotate(-Math.PI / 2 + 0.62 + tilt); // held in a right hand
  const tip = R * 1.1, wood = R * 3.2;
  // graphite point
  ctx.fillStyle = '#1B2436'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(tip, -R * 0.34); ctx.lineTo(tip, R * 0.34); ctx.closePath(); ctx.fill();
  // sharpened wood
  const wg = ctx.createLinearGradient(0, -R, 0, R); wg.addColorStop(0, '#F2D9B5'); wg.addColorStop(0.55, '#E3BF8E'); wg.addColorStop(1, '#C79F6C');
  ctx.fillStyle = wg; ctx.beginPath(); ctx.moveTo(tip, -R * 0.34); ctx.lineTo(wood, -R); ctx.lineTo(wood, R); ctx.lineTo(tip, R * 0.34); ctx.closePath(); ctx.fill();
  // hex body in burgundy lacquer: three faces catch the light differently
  const body = L - wood - R * 3.4;
  ctx.fillStyle = '#8A2439'; ctx.fillRect(wood, -R, body, R * 0.7);
  ctx.fillStyle = '#6E1A2D'; ctx.fillRect(wood, -R * 0.3, body, R * 0.75);
  ctx.fillStyle = '#521221'; ctx.fillRect(wood, R * 0.45, body, R * 0.55);
  ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(wood, -R * 0.82, body, R * 0.16);
  // scalloped edge where lacquer meets wood
  ctx.fillStyle = '#E3BF8E';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(wood, -R + R * (0.33 + i * 0.67), R * 0.34, -Math.PI / 2, Math.PI / 2); ctx.fill(); }
  // ferrule and eraser
  const fx = wood + body;
  const fg = ctx.createLinearGradient(0, -R, 0, R); fg.addColorStop(0, '#EEF1F5'); fg.addColorStop(0.5, '#B9C0CB'); fg.addColorStop(1, '#8C95A3');
  ctx.fillStyle = fg; ctx.fillRect(fx, -R * 1.04, R * 1.7, R * 2.08);
  ctx.fillStyle = 'rgba(40,50,70,0.35)'; ctx.fillRect(fx + R * 0.45, -R * 1.04, R * 0.14, R * 2.08); ctx.fillRect(fx + R * 1.05, -R * 1.04, R * 0.14, R * 2.08);
  ctx.fillStyle = '#0B1F3F'; ctx.beginPath(); ctx.roundRect(fx + R * 1.7, -R * 0.96, R * 1.7, R * 1.92, [0, R * 0.7, R * 0.7, 0]); ctx.fill();
  ctx.restore();
}

export function mountSketch(fig) {
  const canvas = fig.querySelector('canvas');
  const replay = fig.querySelector('.sketch-replay');
  const fallback = () => { fig.classList.add('sketch-failed'); };
  if (!canvas || !canvas.getContext) return fallback();
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { actions, total } = plan(skyline());
  const DRAW_SECONDS = 7.2;
  const speed = total / DRAW_SECONDS; // drawing units per second

  let paper, pctx, s = 1, dpr = 1, raf = 0, running = false;

  function size() {
    const w = canvas.clientWidth || fig.clientWidth; if (!w) return false;
    dpr = Math.min(2, window.devicePixelRatio || 1); s = w / W;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(w * (H / W) * dpr);
    paper = document.createElement('canvas'); paper.width = canvas.width; paper.height = canvas.height;
    pctx = paper.getContext('2d'); pctx.setTransform(dpr, 0, 0, dpr, 0, 0); pctx.lineCap = 'round'; pctx.lineJoin = 'round';
    return true;
  }
  function blit() { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(paper, 0, 0); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function finish() {
    cancelAnimationFrame(raf); running = false;
    if (!size()) return;
    for (const a of actions) if (a.type === 'draw') for (const sub of a.subs) for (let i = 1; i < sub.pts.length; i++) drawSegment(pctx, sub, i, s);
    blit(); fig.classList.add('sketch-done'); if (replay && !reduced) replay.hidden = false;
  }

  function run() {
    cancelAnimationFrame(raf);
    if (!size()) return;
    fig.classList.remove('sketch-done'); if (replay) replay.hidden = true;
    running = true;
    let idx = 0, prog = 0, last = 0, pen = actions[0].subs ? actions[0].subs[0].pts[0] : [0, 0], lift = 10, tilt = 0, outT = 0;
    const state = actions.map((a) => (a.type === 'draw' ? { drawn: a.subs.map(() => 1) } : null));
    const frame = (now) => {
      try {
        const dt = Math.min(0.4, last ? (now - last) / 1000 : 0.016); last = now; // time-based, so slow frame rates still finish on schedule
        let budget = dt; // seconds of work available this frame
        while (budget > 0 && idx < actions.length) {
          const a = actions[idx];
          if (a.type === 'move') {
            const left = a.dur - prog, use = Math.min(left, budget); prog += use; budget -= use;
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
              for (let i = state[idx].drawn[k]; i <= upto; i++) drawSegment(pctx, sub, i, s);
              state[idx].drawn[k] = upto + 1;
              if (k === 0) { const p = sub.pts[upto], q = sub.pts[Math.max(0, upto - 2)]; pen = p; tilt += ((Math.atan2(p[1] - q[1], p[0] - q[0]) > 0 ? 0.05 : -0.05) - tilt) * 0.15; }
            });
            if (frac >= 1) { idx++; prog = 0; }
          }
        }
        blit();
        if (idx < actions.length) {
          drawPencil(ctx, pen[0] * s, pen[1] * s, s, lift, tilt, 1);
          raf = requestAnimationFrame(frame);
        } else if (outT < 1) {
          outT = Math.min(1, outT + dt / 0.7); const e = outT * outT;
          drawPencil(ctx, (pen[0] + 190 * e) * s, (pen[1] + 40 * e) * s, s, 10 + 30 * e, tilt + 0.25 * e, 1 - e);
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

  if (replay) replay.addEventListener('click', run);
  let rw = canvas.clientWidth, rt = 0;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { if (Math.abs(canvas.clientWidth - rw) < 2) return; rw = canvas.clientWidth; try { finish(); } catch (e) { fallback(); } }, 160);
  });
  // an 8s watchdog, the same guard owenspain.com uses: if nothing finished, show the drawing anyway
  setTimeout(() => { if (!fig.classList.contains('sketch-done') && !running) { try { finish(); } catch (e) { fallback(); } } }, 12000);
}
