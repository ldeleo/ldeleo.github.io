// Offline generator: hand-drawn "One system, anchored by criteria" diagram.
// rough.js for wobbly ink, opentype.js to turn text into paths (no font at runtime).
import fs from "node:fs";
import { createRequire } from "node:module"; const require = createRequire(import.meta.url); const rough = require("roughjs/bundled/rough.cjs.js");
import opentype from "opentype.js";

const FONT = "/usr/share/fonts/truetype/sand-box/google/Caveat/Caveat-VariableFont_wght.ttf";
const font = opentype.parse(fs.readFileSync(FONT).buffer.slice(0));
const gen = rough.generator();

const INK = 'var(--read-ink, #1a1916)';
const RUST = 'var(--read-accent, #c45c26)';
const PAPER = 'var(--read-card, #f4f0e6)';
const SOFT = 'var(--read-accent-soft, #f4e7d8)';

let seedN = 7;
const nextSeed = () => (seedN += 13);

function toSvg(drawable, { stroke, sw = 2.2, fill, dash, extra = "" }) {
  return gen.toPaths(drawable).map((p) => { p = { ...p, d: p.d.replace(/-?\d+\.\d+/g, (m) => String(Math.round(parseFloat(m) * 10) / 10)) };
    const isFill = p.fill && p.fill !== "none" && !p.stroke || (p.fill && p.fill !== "none");
    if (isFill) {
      return `<path d="${p.d}" fill="none" stroke="${fill}" stroke-width="1.1" stroke-linecap="round" opacity=".55"/>`;
    }
    return `<path d="${p.d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ""}${extra}/>`;
  }).join("\n    ");
}

const f = (n) => (Math.round(n * 10) / 10).toString();
function pathD(p) {
  return p.commands.map((c) => {
    if (c.type === 'M' || c.type === 'L') return `${c.type}${f(c.x)} ${f(c.y)}`;
    if (c.type === 'Q') return `Q${f(c.x1)} ${f(c.y1)} ${f(c.x)} ${f(c.y)}`;
    if (c.type === 'C') return `C${f(c.x1)} ${f(c.y1)} ${f(c.x2)} ${f(c.y2)} ${f(c.x)} ${f(c.y)}`;
    return 'Z';
  }).join('');
}
let GL = null; // glyph defs for the current svg
function text(str, cx, cy, size, color, anchor = "middle") {
  const glyphs = [...str].map((c) => font.charToGlyph(c));
  const scale = size / font.unitsPerEm;
  let adv = 0; const xs = [];
  glyphs.forEach((g, i) => {
    xs.push(adv);
    adv += g.advanceWidth * scale;
    if (glyphs[i + 1]) adv += font.getKerningValue(g, glyphs[i + 1]) * scale;
  });
  const x0 = anchor === "middle" ? cx - adv / 2 : cx;
  const sw = (size * 0.022).toFixed(2);
  const uses = [];
  glyphs.forEach((g, i) => {
    if (!g.path || !g.path.commands.length || g.name === "space") return;
    const id = `${GL.prefix}${g.index}-${Math.round(size)}`;
    if (!GL.seen.has(id)) {
      GL.seen.add(id);
      GL.defs.push(`<path id="${id}" d="${pathD(g.getPath(0, 0, size))}"/>`);
    }
    uses.push(`<use href="#${id}" x="${f(x0 + xs[i])}" y="${f(cy)}"/>`);
  });
  return `<g fill="${color}" stroke="${color}" stroke-width="${sw}" stroke-linejoin="round">${uses.join("")}</g>`;
}
const width = (s, size) => font.getAdvanceWidth(s, size);

function ellipsePts(cx, cy, rx, ry, a0, a1, n = 60) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = ((a0 + (a1 - a0) * (i / n)) * Math.PI) / 180;
    pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
  }
  return pts;
}


// ---- small doodles (cutaway-book style: simple, a bit of humor) ----
const R = (o = {}) => ({ roughness: 1.1, seed: nextSeed(), bowing: 1, ...o });
const stroke = (d, col, sw = 2) => toSvg(d, { stroke: col, sw });
function robot(x, y, k = 1, extra = "") {
  // x,y = bottom centre of the head, sitting on a box edge
  const w = 34 * k, h = 26 * k, o = [];
  o.push(`<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" fill="${PAPER}"/>`);
  o.push(stroke(gen.rectangle(x - w / 2, y - h, w, h, R()), INK, 2));
  o.push(stroke(gen.line(x, y - h, x - 2 * k, y - h - 10 * k, R({ disableMultiStroke: true })), INK, 2));
  o.push(stroke(gen.circle(x - 2 * k, y - h - 12 * k, 5 * k, R({ disableMultiStroke: true })), RUST, 2));
  o.push(stroke(gen.circle(x - 8 * k, y - h / 2, 5 * k, R({ disableMultiStroke: true })), INK, 1.8));
  o.push(stroke(gen.circle(x + 8 * k, y - h / 2, 5 * k, R({ disableMultiStroke: true })), INK, 1.8));
  o.push(`<circle cx="${x - 8 * k}" cy="${y - h / 2}" r="1.6" fill="${INK}"/><circle cx="${x + 8 * k}" cy="${y - h / 2}" r="1.6" fill="${INK}"/>`);
  return o.join("\n    ") + extra;
}
function person(x, y, k = 1, col = RUST) {
  // head and shoulders sitting on a box edge; x,y = bottom centre
  const o = [];
  o.push(stroke(gen.circle(x, y - 22 * k, 13 * k, R({ disableMultiStroke: true })), col, 2.2));
  o.push(stroke(gen.curve([[x - 16 * k, y], [x - 11 * k, y - 8 * k], [x + 11 * k, y - 8 * k], [x + 16 * k, y]], R({ disableMultiStroke: true })), col, 2.2));
  return o.join("\n    ");
}
function magnifier(x, y, k = 1) {
  return [stroke(gen.circle(x, y, 13 * k, R({ disableMultiStroke: true })), INK, 2.2), stroke(gen.line(x + 9 * k, y + 9 * k, x + 20 * k, y + 20 * k, R({ disableMultiStroke: true })), INK, 3)].join("\n    ");
}
function tick(x, y, k = 1) {
  return stroke(gen.linearPath([[x - 8 * k, y], [x - 2 * k, y + 8 * k], [x + 12 * k, y - 10 * k]], R({ disableMultiStroke: true })), RUST, 3.2);
}
function paper(x, y, k = 1) {
  const o = [`<rect x="${x}" y="${y}" width="${20 * k}" height="${26 * k}" fill="${PAPER}"/>`, stroke(gen.rectangle(x, y, 20 * k, 26 * k, R({ disableMultiStroke: true })), INK, 1.8)];
  [8, 14, 20].forEach((dy) => o.push(stroke(gen.line(x + 4 * k, y + dy * k, x + 16 * k, y + dy * k, R({ disableMultiStroke: true })), INK, 1.3)));
  return o.join("\n    ");
}
function envelope(x, y, k = 1) {
  const w = 30 * k, h = 20 * k;
  return [`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${PAPER}"/>`, stroke(gen.rectangle(x, y, w, h, R({ disableMultiStroke: true })), INK, 1.8), stroke(gen.linearPath([[x, y], [x + w / 2, y + h * 0.6], [x + w, y]], R({ disableMultiStroke: true })), INK, 1.6)].join("\n    ");
}
function espresso(x, y, k = 1) {
  // cup with a saucer and three steam curls (the Italian touch)
  const o = [];
  o.push(stroke(gen.linearPath([[x - 11 * k, y - 14 * k], [x - 9 * k, y], [x + 9 * k, y], [x + 11 * k, y - 14 * k], [x - 11 * k, y - 14 * k]], R({ disableMultiStroke: true })), INK, 2));
  o.push(stroke(gen.arc(x + 12 * k, y - 8 * k, 12 * k, 12 * k, -Math.PI / 2, Math.PI / 2, false, R({ disableMultiStroke: true })), INK, 2));
  o.push(stroke(gen.line(x - 17 * k, y + 3 * k, x + 17 * k, y + 3 * k, R({ disableMultiStroke: true })), INK, 2));
  [-5, 1, 7].forEach((dx) => o.push(stroke(gen.curve([[x + dx * k, y - 18 * k], [x + (dx + 3) * k, y - 24 * k], [x + (dx - 3) * k, y - 30 * k], [x + dx * k, y - 36 * k]], R({ disableMultiStroke: true })), RUST, 1.8)));
  return o.join("\n    ");
}

function build(L) {
  const { W, H, cx, cy, band, loop, centerR, nodes, fs: fsz, centerSize, bandLabelSize, boxes } = L;
  const out = [];
  GL = { prefix: L.cls === 'diagram-wide' ? 'pw' : 'ps', seen: new Set(), defs: [] };
  seedN = 7;
  // outer band: two dashed wobbly ellipses + label between them
  const o = band.outer, i = band.inner;
  out.push(toSvg(gen.ellipse(cx, cy, o.rx * 2, o.ry * 2, { roughness: 1.3, seed: nextSeed(), bowing: 1.2 }), { stroke: INK, sw: 1.8, dash: "9 9", extra: ' opacity=".8"' }));
  out.push(toSvg(gen.ellipse(cx, cy, i.rx * 2, i.ry * 2, { roughness: 1.3, seed: nextSeed(), bowing: 1.2 }), { stroke: INK, sw: 1.8, dash: "9 9", extra: ' opacity=".8"' }));
  // band label centred in the top of the band
  const bandMidY = cy - (o.ry + i.ry) / 2;
  out.push(text("shared context", cx, bandMidY + bandLabelSize * 0.3, bandLabelSize, INK));

  // loop arcs between node boxes (clockwise from top)
  const centers = nodes.map((n) => [n.x, n.y]);
  const rects = nodes.map((n) => ({ x0: n.x - n.w / 2 - 14, x1: n.x + n.w / 2 + 14, y0: n.y - n.h / 2 - 12, y1: n.y + n.h / 2 + 12 }));
  const inside = ([x, y]) => rects.some((r) => x > r.x0 && x < r.x1 && y > r.y0 && y < r.y1);
  const pts = ellipsePts(cx, cy, loop.rx, loop.ry, -90, 270, 360);
  let runs = [], cur = [];
  for (const p of pts) { if (inside(p)) { if (cur.length) runs.push(cur), (cur = []); } else cur.push(p); }
  if (cur.length) runs.push(cur);
  // merge wrap-around (first and last run touch at -90/270 inside top node, so they are separate already)
  runs = runs.filter((r) => r.length > 4);
  for (const r of runs) {
    const sample = [r[0], r[Math.floor(r.length * 0.25)], r[Math.floor(r.length * 0.5)], r[Math.floor(r.length * 0.75)], r[r.length - 1]];
    out.push(toSvg(gen.curve(sample, { roughness: 1.2, seed: nextSeed(), bowing: 1, disableMultiStroke: false }), { stroke: INK, sw: 2.4 }));
    // arrowhead: two short strokes at the end, along the tangent
    const [x1, y1] = r[r.length - 1];
    const [x0, y0] = r[r.length - 6];
    const ang = Math.atan2(y1 - y0, x1 - x0);
    const len = 17, spread = 0.5;
    for (const s of [-1, 1]) {
      const ax = x1 - len * Math.cos(ang + s * spread);
      const ay = y1 - len * Math.sin(ang + s * spread);
      out.push(toSvg(gen.line(x1, y1, ax, ay, { roughness: 0.9, seed: nextSeed(), disableMultiStroke: true }), { stroke: INK, sw: 2.4 }));
    }
  }

  // nodes
  nodes.forEach((n) => {
    const isPerson = n.person;
    const col = isPerson ? RUST : INK;
    // paper behind so the band/loop never cross the text
    out.push(`<rect x="${n.x - n.w / 2}" y="${n.y - n.h / 2}" width="${n.w}" height="${n.h}" rx="3" fill="${PAPER}"/>`);
    if (isPerson) out.push(`<rect x="${n.x - n.w / 2}" y="${n.y - n.h / 2}" width="${n.w}" height="${n.h}" rx="3" fill="${SOFT}"/>`);
    out.push(toSvg(gen.rectangle(n.x - n.w / 2, n.y - n.h / 2, n.w, n.h, { roughness: 1.3, seed: nextSeed(), bowing: 1, }), { stroke: col, sw: isPerson ? 2.6 : 2.2, fill: RUST }));
    const lines = n.lines;
    const lh = fsz * 0.92;
    const y0 = n.y - ((lines.length - 1) * lh) / 2 + fsz * 0.3;
    lines.forEach((ln, k) => out.push(text(ln, n.x, y0 + k * lh, fsz, INK)));
    const top = n.y - n.h / 2;
    const dx = (n.icon === "reviews" ? -1 : 1) * (n.w / 2 - L.iconInset);
    const kk = L.iconScale;
    if (n.icon === "prepare") out.push(robot(n.x + dx, top, kk), paper(n.x + dx - 52 * kk, top - 22 * kk, kk * 0.9));
    if (n.icon === "carry") out.push(robot(n.x + dx, top, kk), envelope(n.x + dx - 62 * kk, top - 17 * kk, kk));
    if (n.icon === "decides") out.push(person(n.x + dx - 10 * kk, top, kk), tick(n.x + dx + 28 * kk, top - 12 * kk, kk));
    if (n.icon === "reviews") out.push(person(n.x + dx - 28 * kk, top, kk), magnifier(n.x + dx + 8 * kk, top - 12 * kk, kk));
  });

  // centre: Criteria, with people smaller underneath
  out.push(`<circle cx="${cx}" cy="${cy}" r="${centerR - 3}" fill="${PAPER}"/><circle cx="${cx}" cy="${cy}" r="${centerR - 3}" fill="${SOFT}"/>`);
  out.push(toSvg(gen.circle(cx, cy, centerR * 2, { roughness: 1.4, seed: nextSeed(), bowing: 1.2, }), { stroke: RUST, sw: 3.2, fill: RUST }));
  const fk = centerR / 96;
  out.push(person(cx - 24 * fk, cy - 14 * fk, 1.5 * fk, RUST));
  out.push(espresso(cx + 34 * fk, cy - 18 * fk, 1.2 * fk));
  out.push(text("Criteria", cx, cy + 38 * fk + centerSize * 0.1, centerSize, INK));
  out.push(text("people", cx, cy + 38 * fk + centerSize * 0.1 + centerSize * 0.6, centerSize * 0.6, INK));

  return `<svg class="${L.cls}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="diagram-people-title" aria-describedby="diagram-people-desc" focusable="false">
    <defs>${GL.defs.join('')}</defs>
    ${out.join("\n    ")}
  </svg>`;
}

const wide = {
  cls: "diagram-wide", W: 960, H: 680, cx: 480, cy: 340,
  band: { outer: { rx: 456, ry: 330 }, inner: { rx: 408, ry: 276 } },
  loop: { rx: 258, ry: 160 }, centerR: 92, fs: 30, centerSize: 38, iconInset: 46, iconScale: 1.4, bandLabelSize: 27,
  nodes: [
    { x: 480, y: 188, w: 230, h: 62, lines: ["Agents prepare"], icon: "prepare" },
    { x: 738, y: 340, w: 210, h: 62, lines: ["A person decides"], person: true, icon: "decides" },
    { x: 480, y: 492, w: 250, h: 62, lines: ["Agents carry it out"], icon: "carry" },
    { x: 222, y: 340, w: 210, h: 62, lines: ["A person reviews"], person: true, icon: "reviews" },
  ],
};
const stack = {
  cls: "diagram-stack", W: 520, H: 600, cx: 260, cy: 300,
  band: { outer: { rx: 254, ry: 292 }, inner: { rx: 206, ry: 240 } },
  loop: { rx: 140, ry: 150 }, centerR: 62, fs: 27, centerSize: 28, iconInset: 30, iconScale: 0.95, bandLabelSize: 26,
  nodes: [
    { x: 260, y: 150, w: 150, h: 66, lines: ["Agents", "prepare"], icon: "prepare" },
    { x: 397, y: 300, w: 120, h: 66, lines: ["A person", "decides"], person: true, icon: "decides" },
    { x: 260, y: 450, w: 168, h: 66, lines: ["Agents carry", "it out"], icon: "carry" },
    { x: 123, y: 300, w: 120, h: 66, lines: ["A person", "reviews"], person: true, icon: "reviews" },
  ],
};
const dir = process.argv[2] || ".";
fs.writeFileSync(`${dir}/people-wide.svg`, build(wide));
fs.writeFileSync(`${dir}/people-stack.svg`, build(stack));
console.log("ok");
