// Hand-drawn SVG, generated at build time with Rough.js. Seeds are fixed so every build draws the same lines.
import rough from 'roughjs';

const INK = '#18243C';
const base = { stroke: INK, strokeWidth: 1.5, roughness: 1.25, bowing: 1.1, preserveVertices: false };
const gen = (seed) => rough.generator({ options: { ...base, seed } });

// Every stroke gets pathLength="1" so CSS/GSAP can draw it with a dash offset of 1 -> 0.
const paths = (g, drawable, cls = '') => g.toPaths(drawable).map((p) => {
  const isFill = p.fill && p.fill !== 'none';
  return `<path class="rk ${isFill ? 'rk-fill' : 'rk-line'} ${cls}" d="${p.d}" fill="${isFill ? p.fill : 'none'}" stroke="${isFill ? 'none' : p.stroke}" stroke-width="${p.strokeWidth}" ${isFill ? '' : 'pathLength="1"'} stroke-linecap="round" stroke-linejoin="round"/>`;
}).join('');
const svg = (w, h, inner, attrs = '') => `<svg viewBox="0 0 ${w} ${h}" fill="none" aria-hidden="true" ${attrs}>${inner}</svg>`;

// A long pencil rule, drawn twice the way a ruler line gets gone over.
// A loose underline for a single line of type.
export function underline(seed = 7, color = INK, w = 600) {
  const g = gen(seed);
  return svg(w, 16, paths(g, g.curve([[4, 9], [w * 0.3, 5], [w * 0.62, 11], [w - 4, 6]], { stroke: color, roughness: 1.4, strokeWidth: 1.6 })), 'class="underline" preserveAspectRatio="none"');
}

export function rule(seed = 1, color = INK, w = 1240) {
  const g = gen(seed);
  return svg(w, 10, paths(g, g.line(2, 5, w - 2, 5.5, { stroke: color, roughness: 0.9, bowing: 0.5, strokeWidth: 1.3 })), 'class="rule" preserveAspectRatio="none"');
}

// A frame that stretches to whatever box it sits in.
export function frame(seed = 2, { color = INK, fill = null, solid = false, w = 400, h = 240 } = {}) {
  const g = gen(seed);
  const o = { stroke: color, roughness: 1.5, strokeWidth: 1.5 };
  if (fill) Object.assign(o, solid ? { fill, fillStyle: 'solid' } : { fill, fillStyle: 'hachure', hachureGap: 7, hachureAngle: -41, fillWeight: 0.7 });
  return svg(w, h, paths(g, g.rectangle(4, 4, w - 8, h - 8, o)), 'class="frame" preserveAspectRatio="none"');
}

// Parent -> its holdings. Drawn at 1000 wide, stretched across the row; one drop per column.
export function wires(seed = 3, n = 4) {
  const g = gen(seed);
  const o = { roughness: 1.1, strokeWidth: 1.4 };
  const seg = (x1, y1, x2, y2) => paths(g, g.line(x1, y1, x2, y2, o));
  const xs = Array.from({ length: n }, (_, i) => (1000 / n) * (i + 0.5));
  return svg(1000, 84, seg(500, 0, 500, 40) + seg(xs[0] - 6, 40, xs[n - 1] + 6, 41) + xs.map((x) => seg(x, 38, x, 82) + paths(g, g.linearPath([[x - 6, 72], [x, 82], [x + 6, 72]], o))).join(''), 'class="wires" preserveAspectRatio="none"');
}

export function circled(seed = 4) {
  const g = gen(seed);
  return svg(72, 72, paths(g, g.circle(36, 36, 58, { roughness: 1.6, strokeWidth: 1.5 })), 'class="ring"');
}

export function arrow(seed = 5) {
  const g = gen(seed);
  const o = { roughness: 1.2, strokeWidth: 1.4 };
  return svg(160, 40, paths(g, g.curve([[4, 26], [50, 10], [110, 12], [152, 22]], o)) + paths(g, g.linearPath([[138, 12], [153, 22], [137, 31]], o)), 'class="arrow"');
}

// Title block, the kind that sits in the corner of an architect's sheet.
export function titleBlock(seed = 6, color = '#FFFFFF') {
  const g = gen(seed);
  const o = { stroke: color, roughness: 1.1, strokeWidth: 1.3 };
  return svg(360, 150, paths(g, g.rectangle(3, 3, 354, 144, o)) + paths(g, g.line(3, 62, 357, 62, o)) + paths(g, g.line(3, 106, 357, 106, o)) + paths(g, g.line(210, 106, 210, 147, o)), 'class="frame" preserveAspectRatio="none"');
}

// ---------- the holdings, as small drawings ----------
const hatch = { fill: 'rgba(24,36,60,0.55)', fillStyle: 'hachure', hachureGap: 5.5, hachureAngle: -41, fillWeight: 0.7 };
export const icons = {
  // a speech bubble carrying a voice waveform
  ai(seed = 11) {
    const g = gen(seed);
    const o = { roughness: 1.3 };
    const bubble = g.path('M14 14 H106 Q116 14 116 24 V70 Q116 80 106 80 H52 L34 98 V80 H24 Q14 80 14 70 Z', { ...o, ...hatch, hachureGap: 9, fill: 'rgba(24,36,60,0.22)' });
    const bars = [[34, 18], [46, 34], [58, 22], [70, 42], [82, 26], [94, 14]].map(([x, h]) => paths(g, g.line(x, 47 - h / 2, x, 47 + h / 2, { roughness: 0.8, strokeWidth: 2.2 }))).join('');
    return svg(130, 110, paths(g, bubble) + bars, 'class="icon"');
  },
  // three rack units with status lights
  infra(seed = 12) {
    const g = gen(seed);
    const unit = (y, filled) => paths(g, g.rectangle(16, y, 98, 24, { roughness: 1.3, ...(filled ? hatch : {}) })) + paths(g, g.circle(30, y + 12, 6, { roughness: 0.9 })) + paths(g, g.circle(44, y + 12, 6, { roughness: 0.9 })) + paths(g, g.line(62, y + 12, 102, y + 12, { roughness: 0.8, strokeWidth: 1.2 }));
    return svg(130, 110, unit(10, false) + unit(42, true) + unit(74, false), 'class="icon"');
  },
  // a shipping crate: goods moving through the company's brands
  trade(seed = 14) {
    const g = gen(seed);
    const o = { roughness: 1.3 };
    const front = paths(g, g.rectangle(16, 42, 80, 56, o));
    const top = paths(g, g.polygon([[16, 42], [36, 20], [116, 20], [96, 42]], o));
    const side = paths(g, g.polygon([[96, 42], [116, 20], [116, 76], [96, 98]], { ...o, ...hatch }));
    const tape = paths(g, g.line(56, 42, 56, 98, { roughness: 0.9, strokeWidth: 1.2 })) + paths(g, g.line(66, 20, 46, 42, { roughness: 0.9, strokeWidth: 1.2 }));
    const label = paths(g, g.rectangle(24, 74, 22, 14, { roughness: 1 }));
    return svg(130, 110, front + top + side + tape + label, 'class="icon"');
  },
  // a house on its lot: gable roof, chimney, door, one window
  estate(seed = 15) {
    const g = gen(seed);
    const o = { roughness: 1.3 };
    const chimney = paths(g, g.rectangle(84, 16, 12, 24, o));
    const roof = paths(g, g.polygon([[65, 10], [120, 46], [10, 46]], { ...o, ...hatch }));
    const body = paths(g, g.rectangle(22, 46, 86, 50, o));
    const door = paths(g, g.rectangle(56, 64, 18, 32, { roughness: 1 })) + paths(g, g.circle(70, 81, 3, { roughness: 0.8 }));
    const win = paths(g, g.rectangle(82, 58, 18, 16, { roughness: 1 })) + paths(g, g.line(91, 58, 91, 74, { roughness: 0.8, strokeWidth: 1.1 })) + paths(g, g.line(82, 66, 100, 66, { roughness: 0.8, strokeWidth: 1.1 }));
    const win2 = paths(g, g.rectangle(30, 58, 18, 16, { roughness: 1 })) + paths(g, g.line(39, 58, 39, 74, { roughness: 0.8, strokeWidth: 1.1 })) + paths(g, g.line(30, 66, 48, 66, { roughness: 0.8, strokeWidth: 1.1 }));
    const ground = paths(g, g.line(4, 100, 126, 100, o));
    return svg(130, 110, chimney + roof + body + door + win + win2 + ground, 'class="icon"');
  },
  // a small institution: pediment, columns, steps
  hold(seed = 13) {
    const g = gen(seed);
    const o = { roughness: 1.3 };
    const roof = paths(g, g.polygon([[65, 8], [118, 38], [12, 38]], { ...o, ...hatch }));
    const beam = paths(g, g.rectangle(16, 38, 98, 9, o));
    const cols = [28, 52, 78, 102].map((x) => paths(g, g.line(x, 48, x, 86, { roughness: 0.9, strokeWidth: 2 }))).join('');
    const steps = paths(g, g.rectangle(12, 86, 106, 8, o)) + paths(g, g.line(4, 100, 126, 100, o));
    return svg(130, 110, roof + beam + cols + steps, 'class="icon"');
  },
};
