// Line engravings, built at generate time as static SVG (no runtime library).
// The look is a banknote or stock-certificate engraving: clean outlines, horizontal hatching on
// the shadow side, fine verticals on the lit side. Every shape is filled with its field colour so
// nearer forms hide the ones behind them.

const r1 = (n) => Math.round(n * 10) / 10;

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

const hlines = (x1, x2, yTop, yBot, gap) => {
  let d = '';
  for (let y = yBot - gap / 2; y > yTop; y -= gap) d += `M${r1(x1)} ${r1(y)}H${r1(x2)}`;
  return d;
};

// ---------------------------------------------------------------- skyline
// Charlotte, drawn as an elevation. Ground line at G. The named towers are loose portraits:
// Duke Energy Center (sloped crown), Bank of America Corporate Center (crown of rods),
// One Wells Fargo Center (the rounded "jukebox"), Hearst Tower (flared top), Truist Center.
const SW = 1600, SH = 460, G = 420;

function silhouette(b) {
  const { x, w, h } = b;
  const left = [], right = [];
  let y = G;
  const tiers = b.tiers || [[1, 1]];
  tiers.forEach(([wf, hf], i) => {
    const tw = w * wf, l = x - tw / 2, r = x + tw / 2;
    const top = y - h * hf;
    left.push([l, i === 0 ? G : y]); right.push([r, i === 0 ? G : y]);
    left.push([l, top]); right.push([r, top]);
    y = top;
  });
  const [lw] = tiers[tiers.length - 1];
  const tw = w * lw, l = x - tw / 2, r = x + tw / 2;
  let crown = [];
  switch (b.crown) {
    case 'slope':
      left.pop(); left.push([l, y - tw * 0.55]);
      break;
    case 'pyramid':
      crown = [[x, y - tw * 0.7]];
      break;
    case 'arch': {
      const rr = tw * 0.32;
      left.pop(); right.pop();
      left.push([l, y + rr]); right.push([r, y + rr]);
      for (let a = 180; a <= 270; a += 10) crown.push([l + rr + rr * Math.cos(a * Math.PI / 180), y + rr + rr * Math.sin(a * Math.PI / 180)]);
      for (let a = 270; a <= 360; a += 10) crown.push([r - rr + rr * Math.cos(a * Math.PI / 180), y + rr + rr * Math.sin(a * Math.PI / 180)]);
      break;
    }
    case 'flare': {
      const fh = h * 0.1;
      crown = [[l - tw * 0.08, y - fh], [r + tw * 0.08, y - fh]];
      break;
    }
    case 'rods': {
      const n = 13, cw = tw * 0.9, step = cw / (n - 1);
      for (let i = 0; i < n; i++) {
        const t = (i - (n - 1) / 2) / ((n - 1) / 2);
        const rh = tw * 0.62 * Math.sqrt(Math.max(0, 1 - t * t)) + tw * 0.08;
        const cx = x - cw / 2 + i * step;
        crown.push([cx - 0.9, y], [cx - 0.9, y - rh], [cx + 0.9, y - rh], [cx + 0.9, y]);
      }
      break;
    }
    default: break;
  }
  const pts = [...left, ...crown, ...right.reverse()];
  return 'M' + pts.map(([px, py]) => `${r1(px)} ${r1(py)}`).join('L') + 'Z';
}

function topOf(b) {
  const sum = (b.tiers || [[1, 1]]).reduce((a, [, hf]) => a + hf, 0);
  const extra = { rods: b.w * 0.75, pyramid: b.w * 0.5, slope: b.w * 0.4, flare: b.h * 0.1 }[b.crown] || 0;
  return G - b.h * sum - extra;
}

function buildingShade(b, gap) {
  const top = topOf(b) - 4;
  const half = b.w * 0.6 + 4;
  const split = b.x + b.w * 0.14;
  const deep = b.x + b.w * 0.34;
  // shadow side, then a second offset pass on the far edge so the shade deepens toward the corner
  const hatch = hlines(split, b.x + half, top, G, gap) + hlines(deep, b.x + half, top, G - gap / 2, gap);
  let mull = '';
  const mg = b.w > 70 ? 7 : 6;
  for (let xx = b.x - half; xx < split - 2; xx += mg) mull += `M${r1(xx)} ${G}V${r1(top)}`;
  let floors = '';
  for (let y = G - 14; y > top; y -= 14) floors += `M${r1(b.x - half)} ${r1(y)}H${r1(split)}`;
  return { hatch, mull, floors };
}

export function skyline({ id = 'sky', label = 'A line engraving of the Charlotte skyline', className = 'skyline' } = {}) {
  const rand = rng(7);
  const far = [];
  for (let x = 10; x < SW;) {
    const w = 34 + rand() * 46;
    const core = x > 630 && x < 1580;
    const h = (core ? 70 : 26) + rand() * (core ? 90 : 46);
    far.push({ x: x + w / 2, w, h, crown: rand() > 0.82 ? 'pyramid' : undefined });
    x += w + 2 + rand() * 10;
  }
  const towers = [
    { x: 800, w: 64, h: 120, tiers: [[1, 1], [0.8, 0.35]], crown: 'pyramid' },
    { x: 900, w: 74, h: 200, crown: 'arch' },
    { x: 1260, w: 70, h: 165, tiers: [[1, 1], [0.86, 0.22]], crown: 'flare' },
    { x: 1120, w: 92, h: 168, tiers: [[1, 1], [0.84, 0.34], [0.66, 0.24], [0.46, 0.16]], crown: 'rods' },
    { x: 1015, w: 82, h: 270, tiers: [[1, 1], [0.8, 0.08]], crown: 'slope' },
    { x: 1380, w: 66, h: 210, tiers: [[1, 1], [0.78, 0.12]], crown: 'pyramid' },
    { x: 1475, w: 60, h: 150 },
    { x: 710, w: 58, h: 110 },
  ];
  const near = [];
  for (let x = -10; x < SW;) {
    const w = 46 + rand() * 70;
    near.push({ x: x + w / 2, w, h: 14 + rand() * 30 });
    x += w + 4 + rand() * 30;
  }
  const all = [...far.map((b) => ({ ...b, layer: 'far' })), ...towers.map((b) => ({ ...b, h: b.h * 1.18, layer: 'tower' })), ...near.map((b) => ({ ...b, layer: 'near' }))];

  let defs = '', body = '';
  all.forEach((b, i) => {
    const d = silhouette(b);
    const s = buildingShade(b, b.layer === 'far' ? 4.2 : b.layer === 'near' ? 3.2 : 3);
    // the engraver works outward from the tallest tower
    const delay = (b.layer === 'tower' ? 0 : b.layer === 'far' ? 0.25 : 0.45) + Math.abs(b.x - 1070) / 1600 * 0.7;
    defs += `<clipPath id="${id}${i}"><path d="${d}"/></clipPath>`;
    body += `<g class="b ${b.layer}" style="--d:${delay.toFixed(2)}s"><path class="mass" d="${d}"/><g class="shade" clip-path="url(#${id}${i})"><path class="hatch" d="${s.hatch}"/><path class="mull" d="${s.mull}"/>${b.layer === 'tower' ? `<path class="floors" d="${s.floors}"/>` : ''}</g><path class="edge" pathLength="1" d="${d}"/></g>`;
  });

  let sky = '';
  for (let k = 0, y = G - 6; y > 40; k++) { sky += `M0 ${r1(y)}H${SW}`; y -= 3 + k * 0.55; }
  let ground = '';
  for (let k = 0, y = G + 5; y < SH; k++) { ground += `M0 ${r1(y)}H${SW}`; y += 3 + k * 1.6; }

  return `<svg class="${className}" viewBox="0 0 ${SW} ${SH}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
<defs>${defs}<linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="${id}m"><rect width="${SW}" height="${G}" fill="url(#${id}f)"/></mask></defs>
<path class="sky" mask="url(#${id}m)" d="${sky}"/>
${body}
<path class="ground" d="${ground}"/>
<path class="horizon" pathLength="1" d="M0 ${G}H${SW}"/>
</svg>`;
}

// ---------------------------------------------------------------- vignettes
// Small engraved elevations, one per holding. Each part: d (outline), optional hatch box
// [x1, y1, x2, y2, gap] clipped to the part, optional extra line work drawn on top.
// Parts are listed back to front.
const rect = (x1, y1, x2, y2) => `M${x1} ${y1}H${x2}V${y2}H${x1}Z`;

function vignette(id, parts, label) {
  let defs = '', body = '';
  parts.forEach((p, i) => {
    const cid = `${id}${i}`;
    let shade = '';
    if (p.hatch) {
      const [x1, y1, x2, y2, gap = 3] = p.hatch;
      defs += `<clipPath id="${cid}"><path d="${p.d}"/></clipPath>`;
      shade = `<path class="hatch" clip-path="url(#${cid})" d="${hlines(x1, x2, y1, y2, gap)}"/>`;
    }
    body += `<g class="${p.cls || 'part'}"><path class="mass${p.dark ? ' dark' : ''}" d="${p.d}"/>${shade}${p.lines ? `<path class="fine" d="${p.lines}"/>` : ''}<path class="edge" pathLength="1" d="${p.d}"/></g>`;
  });
  return `<svg class="vig" viewBox="0 0 200 124" aria-hidden="true" focusable="false" data-label="${label}" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${body}<path class="base" pathLength="1" d="M8 118H192"/></svg>`;
}

const range = (a, b, s) => { const o = []; for (let v = a; v <= b + 1e-6; v += s) o.push(Math.round(v * 10) / 10); return o; };

export const vignettes = {
  // Software and AI systems: a terminal with code on the screen
  software: () => {
    const code = [[30, 56, 60], [38, 64, 104], [46, 64, 92], [54, 72, 126], [62, 72, 110], [70, 64, 84], [78, 56, 70]];
    return vignette('vs', [
      { d: 'M92 96L89 110H111L108 96Z', hatch: [86, 96, 114, 110, 2.4] },
      { d: rect(64, 110, 136, 118), hatch: [108, 110, 136, 118, 2.4] },
      { d: rect(36, 12, 164, 96), hatch: [138, 12, 164, 96, 3] },
      { d: rect(46, 22, 154, 86), lines: code.map(([y, a, b]) => `M${a} ${y}H${b}`).join('') + 'M82 78H88' },
      { d: rect(90, 74, 96, 81), dark: true },
    ], 'software');
  },
  // Digital infrastructure: a server cabinet
  infrastructure: () => {
    const units = range(0, 5, 1).map((i) => 16 + i * 16.4);
    return vignette('vi', [
      { d: 'M136 10L150 17V118H136Z', hatch: [136, 10, 150, 118, 2.6] },
      { d: rect(62, 10, 136, 118) },
      ...units.map((y) => ({ d: rect(68, y, 130, y + 12), lines: range(92, 124, 3).map((x) => `M${x} ${r1(y + 3)}V${r1(y + 9)}`).join('') })),
      ...units.map((y, i) => ({ d: rect(73, y + 4.5, 77, y + 8.5), dark: i % 2 === 0 })),
    ], 'infrastructure');
  },
  // Commerce and trade: a freight container with a crate of goods on top
  commerce: () => vignette('vc', [
    { d: rect(20, 46, 180, 116), hatch: [150, 46, 180, 116, 3] },
    { d: rect(25, 51, 175, 111), lines: range(30, 170, 5).map((x) => `M${x} 52V110`).join('') },
    ...[[20, 46], [173, 46], [20, 109], [173, 109]].map(([x, y]) => ({ d: rect(x, y, x + 7, y + 7), dark: true })),
    { d: rect(40, 16, 86, 46), hatch: [72, 16, 86, 46, 2.6], lines: 'M40 26H86M40 36H86M44 19L82 43' },
  ], 'commerce'),
  // Real estate: a house
  estate: () => vignette('ve', [
    { d: rect(122, 24, 134, 52), hatch: [128, 24, 134, 52, 2.4] },
    { d: 'M36 64L100 18L164 64Z', hatch: [100, 18, 164, 64, 3.4], lines: 'M64 44H136' },
    { d: rect(50, 62, 150, 118), hatch: [120, 62, 150, 118, 3] },
    { d: rect(92, 86, 108, 118), hatch: [92, 86, 108, 118, 2.4] },
    { d: rect(60, 76, 80, 98), lines: 'M70 76V98M60 87H80' },
    { d: rect(122, 76, 142, 98), lines: 'M132 76V98M122 87H142' },
  ], 'estate'),
  // Strategic holdings: a classical portico
  holdings: () => vignette('vh', [
    { d: rect(40, 50, 160, 104), hatch: [40, 50, 160, 104, 3.6] },
    ...[46, 78, 110, 142].flatMap((x) => [
      { d: rect(x, 52, x + 12, 102), hatch: [x + 8.5, 52, x + 12, 102, 2.2], lines: `M${x + 3} 54V100M${x + 6} 54V100` },
      { d: rect(x - 2, 48, x + 14, 52) },
      { d: rect(x - 2, 102, x + 14, 106) },
    ]),
    { d: rect(34, 38, 166, 48), lines: 'M34 43H166' },
    { d: 'M30 38L100 9L170 38Z', hatch: [30, 9, 170, 38, 3.2] },
    { d: rect(30, 106, 170, 112) },
    { d: rect(24, 112, 176, 118), hatch: [24, 112, 176, 118, 2.4] },
  ], 'holdings'),
};
