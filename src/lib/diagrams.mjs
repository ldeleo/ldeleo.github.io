/**
 * Inline figures for the book. Two layouts each: a wide one and a stacked
 * one. CSS shows one at a time, so only the visible SVG is read aloud.
 * Colors are the reading-theme variables, so light and dark follow the page.
 */

function frame(id, title, description, caption, wide, stack) {
  return `<figure class="diagram" id="${id}">
  <p class="diagram-title" id="${id}-title">${title}</p>
  <p class="diagram-desc" id="${id}-desc">${description}</p>
  ${wide}
  ${stack}
  <p class="diagram-caption">${caption}</p>
</figure>`;
}

function svg(cls, box, labelId, captionId, body) {
  return `<svg class="${cls}" viewBox="${box}" role="img" aria-labelledby="${labelId}" aria-describedby="${captionId}" focusable="false">
  ${body}
</svg>`;
}

const ink = "currentColor";
const sans = "var(--font-sans)";
const serif = "var(--font-serif)";

function systemWide(labelId, captionId) {
  return svg(
    "diagram-wide",
    "0 0 720 380",
    labelId,
    captionId,
    `
    <path d="M148 112C230 40 490 40 572 112" fill="none" stroke="${ink}" stroke-width="1.5"/>
    <path d="M560 100l12 12-16 6" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M572 214C490 286 230 286 148 214" fill="none" stroke="${ink}" stroke-width="1.5"/>
    <path d="M160 226l-12-12 16-8" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>
    <text x="360" y="28" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="15">Loops that close fast</text>
    <circle cx="92" cy="163" r="58" fill="var(--read-card)" stroke="${ink}" stroke-width="1.5"/>
    <text x="92" y="169" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="18">People</text>
    <rect x="200" y="103" width="320" height="120" rx="18" fill="var(--read-card)" stroke="${ink}" stroke-width="1.5"/>
    <text x="360" y="158" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="22">Shared memory</text>
    <text x="360" y="184" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="14">one system</text>
    <circle cx="628" cy="163" r="58" fill="var(--read-card)" stroke="${ink}" stroke-width="1.5"/>
    <text x="628" y="169" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="18">Agents</text>
    <circle cx="168" cy="318" r="6" fill="var(--read-accent)"/>
    <text x="180" y="323" fill="var(--read-accent)" font-family="${sans}" font-size="14">Judgment</text>
    <circle cx="292" cy="318" r="6" fill="var(--read-accent)"/>
    <text x="304" y="323" fill="var(--read-accent)" font-family="${sans}" font-size="14">Judgment</text>
    <circle cx="416" cy="318" r="6" fill="var(--read-accent)"/>
    <text x="428" y="323" fill="var(--read-accent)" font-family="${sans}" font-size="14">Judgment</text>
    <text x="360" y="356" text-anchor="middle" fill="var(--read-accent)" font-family="${sans}" font-size="14">where a person decides</text>`
  );
}

function systemStack(labelId, captionId) {
  return svg(
    "diagram-stack",
    "0 0 360 640",
    labelId,
    captionId,
    `
    <text x="180" y="28" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="14">Loops that close fast</text>
    <circle cx="180" cy="86" r="44" fill="var(--read-card)" stroke="${ink}" stroke-width="1.5"/>
    <text x="180" y="92" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="16">People</text>
    <path d="M180 130v28" fill="none" stroke="${ink}" stroke-width="1.5"/>
    <path d="M174 150l6 10 6-10" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>
    <rect x="36" y="176" width="248" height="92" rx="16" fill="var(--read-card)" stroke="${ink}" stroke-width="1.5"/>
    <text x="160" y="216" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="18">Shared memory</text>
    <text x="160" y="240" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">one system</text>
    <circle cx="78" cy="304" r="6" fill="var(--read-accent)"/>
    <text x="92" y="309" fill="var(--read-accent)" font-family="${sans}" font-size="14">Judgment</text>
    <circle cx="78" cy="332" r="6" fill="var(--read-accent)"/>
    <text x="92" y="337" fill="var(--read-accent)" font-family="${sans}" font-size="14">Judgment</text>
    <circle cx="78" cy="360" r="6" fill="var(--read-accent)"/>
    <text x="92" y="365" fill="var(--read-accent)" font-family="${sans}" font-size="14">Judgment</text>
    <text x="160" y="392" text-anchor="middle" fill="var(--read-accent)" font-family="${sans}" font-size="13">where a person decides</text>
    <path d="M160 408v28" fill="none" stroke="${ink}" stroke-width="1.5"/>
    <path d="M154 428l6 10 6-10" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="160" cy="512" r="44" fill="var(--read-card)" stroke="${ink}" stroke-width="1.5"/>
    <text x="160" y="518" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="16">Agents</text>
    <path d="M204 512C332 496 332 96 224 86" fill="none" stroke="${ink}" stroke-width="1.5"/>
    <path d="M214 98l10-14 6 12" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>`
  );
}

function timelineWide(labelId, captionId) {
  return svg(
    "diagram-wide",
    "0 0 720 230",
    labelId,
    captionId,
    `
    <line x1="88" y1="78" x2="632" y2="78" stroke="${ink}" stroke-width="1.5"/>
    <circle cx="120" cy="78" r="7" fill="var(--read-card)" stroke="${ink}" stroke-width="1.5"/>
    <circle cx="600" cy="78" r="7" fill="var(--read-accent)" stroke="var(--read-accent)" stroke-width="1.5"/>
    <text x="120" y="40" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="18">July 2026</text>
    <text x="120" y="112" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">The essay</text>
    <text x="120" y="134" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="14">from the beginning</text>
    <text x="360" y="168" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">What changed</text>
    <text x="360" y="192" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="14">start date · people and agents</text>
    <text x="360" y="214" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="14">shared memory · company</text>
    <text x="600" y="40" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="18">November 2026</text>
    <text x="600" y="112" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">Working definition · v0.2</text>
    <text x="600" y="134" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="14">people and agents</text>`
  );
}

function timelineStack(labelId, captionId) {
  return svg(
    "diagram-stack",
    "0 0 360 340",
    labelId,
    captionId,
    `
    <line x1="36" y1="36" x2="36" y2="300" stroke="${ink}" stroke-width="1.5"/>
    <circle cx="36" cy="48" r="6" fill="var(--read-card)" stroke="${ink}" stroke-width="1.5"/>
    <text x="56" y="44" fill="${ink}" font-family="${serif}" font-size="16">July 2026</text>
    <text x="56" y="68" fill="var(--read-muted)" font-family="${sans}" font-size="13">The essay · from the beginning</text>
    <text x="56" y="150" fill="var(--read-muted)" font-family="${sans}" font-size="13">What changed</text>
    <text x="56" y="174" fill="${ink}" font-family="${sans}" font-size="14">start date</text>
    <text x="56" y="196" fill="${ink}" font-family="${sans}" font-size="14">people and agents</text>
    <text x="56" y="218" fill="${ink}" font-family="${sans}" font-size="14">shared memory · company</text>
    <circle cx="36" cy="292" r="6" fill="var(--read-accent)"/>
    <text x="56" y="288" fill="${ink}" font-family="${serif}" font-size="16">November 2026</text>
    <text x="56" y="312" fill="var(--read-muted)" font-family="${sans}" font-size="13">v0.2 · people and agents</text>`
  );
}

function wordsWide(labelId, captionId) {
  return svg(
    "diagram-wide",
    "0 0 720 250",
    labelId,
    captionId,
    `
    <rect x="250" y="78" width="220" height="92" rx="16" fill="var(--read-card)" stroke="var(--read-accent)" stroke-width="1.75"/>
    <text x="360" y="118" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="18">AI-native</text>
    <text x="360" y="142" text-anchor="middle" fill="var(--read-accent)" font-family="${sans}" font-size="13">how it is built</text>
    <rect x="16" y="16" width="200" height="72" rx="14" fill="var(--read-card)" stroke="${ink}" stroke-width="1.25"/>
    <text x="116" y="46" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="16">AI-enabled</text>
    <text x="116" y="68" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="12">a feature added</text>
    <rect x="504" y="16" width="200" height="72" rx="14" fill="var(--read-card)" stroke="${ink}" stroke-width="1.25"/>
    <text x="604" y="46" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="16">AI-first</text>
    <text x="604" y="68" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="12">a direction</text>
    <rect x="260" y="186" width="200" height="52" rx="14" fill="var(--read-card)" stroke="${ink}" stroke-width="1.25"/>
    <text x="360" y="218" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="16">Agentic · a capability</text>`
  );
}

function wordsStack(labelId, captionId) {
  return svg(
    "diagram-stack",
    "0 0 360 420",
    labelId,
    captionId,
    `
    <rect x="40" y="16" width="280" height="88" rx="16" fill="var(--read-card)" stroke="var(--read-accent)" stroke-width="1.75"/>
    <text x="180" y="52" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="18">AI-native</text>
    <text x="180" y="76" text-anchor="middle" fill="var(--read-accent)" font-family="${sans}" font-size="13">how it is built · this book</text>
    <rect x="40" y="124" width="280" height="72" rx="14" fill="var(--read-card)" stroke="${ink}" stroke-width="1.25"/>
    <text x="180" y="154" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="16">AI-enabled</text>
    <text x="180" y="176" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">a feature added</text>
    <rect x="40" y="212" width="280" height="72" rx="14" fill="var(--read-card)" stroke="${ink}" stroke-width="1.25"/>
    <text x="180" y="242" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="16">AI-first</text>
    <text x="180" y="264" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">a direction</text>
    <rect x="40" y="300" width="280" height="72" rx="14" fill="var(--read-card)" stroke="${ink}" stroke-width="1.25"/>
    <text x="180" y="330" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="16">Agentic</text>
    <text x="180" y="352" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">a capability</text>`
  );
}

function wavesWide(labelId, captionId) {
  return svg(
    "diagram-wide",
    "0 0 720 280",
    labelId,
    captionId,
    `
    <text x="180" y="36" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="18">Cloud-native, then</text>
    <text x="540" y="36" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="18">AI-native, now</text>
    <line x1="360" y1="16" x2="360" y2="264" stroke="var(--read-line)" stroke-width="1.5"/>
    <text x="180" y="84" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="14">A community wrote it down</text>
    <text x="180" y="106" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">CNCF v1.1 · February 2024</text>
    <text x="540" y="84" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="14">Written in public, and dated</text>
    <text x="540" y="106" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">Working definition · v0.2</text>
    <text x="180" y="160" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="14">Practices, not products</text>
    <text x="540" y="160" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="14">How the company is built</text>
    <text x="180" y="214" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="14">One layer got cheaper</text>
    <text x="180" y="236" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">the store, over ~15 years</text>
    <text x="540" y="214" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="14">More of the company moves</text>
    <text x="540" y="236" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">building, selling, support, the loop</text>`
  );
}

function wavesStack(labelId, captionId) {
  return svg(
    "diagram-stack",
    "0 0 360 460",
    labelId,
    captionId,
    `
    <text x="180" y="32" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="17">Cloud-native, then</text>
    <text x="180" y="64" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="14">A community wrote it down</text>
    <text x="180" y="86" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">CNCF v1.1 · February 2024</text>
    <text x="180" y="122" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="14">Practices, not products</text>
    <text x="180" y="158" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="14">One layer got cheaper</text>
    <text x="180" y="180" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">the store, over ~15 years</text>
    <line x1="40" y1="208" x2="320" y2="208" stroke="var(--read-line)" stroke-width="1.5"/>
    <text x="180" y="248" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="17">AI-native, now</text>
    <text x="180" y="280" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="14">Written in public, and dated</text>
    <text x="180" y="302" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">Working definition · v0.2</text>
    <text x="180" y="338" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="14">How the company is built</text>
    <text x="180" y="374" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="14">More of the company moves</text>
    <text x="180" y="396" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">building, selling, support, the loop</text>`
  );
}

const FIGURES = {
  system: {
    title: "One system",
    description:
      "People on one side and agents on the other, sharing one memory. The work moves in loops that close fast. Ember marks show where human judgment decides.",
    caption:
      "People and agents share one memory. The work moves in loops that close quickly, and the marked points are where a person decides.",
    wide: systemWide,
    stack: systemStack,
  },
  timeline: {
    title: "How the definition moved",
    description:
      "A timeline from the July 2026 essay, built around AI from the beginning, to the November 2026 working definition, version 0.2. Between them: the start date mattered less, people and agents replaced built around AI, infrastructure became shared memory, and startup became company.",
    caption:
      "The essay came out in July 2026, and the working definition, version 0.2, dates from November 2026. Four things changed in between.",
    wide: timelineWide,
    stack: timelineStack,
  },
  words: {
    title: "Four words, four jobs",
    description:
      "AI-enabled is a feature added. AI-first is a direction. Agentic is a capability. AI-native, in this book, is how the company is built.",
    caption: "A summary of the distinctions above. AI-native is the term this book uses. The other three name things that sit close to it.",
    wide: wordsWide,
    stack: wordsStack,
  },
  waves: {
    title: "Then, and this time",
    description:
      "Cloud-native was written down by a community, as practices rather than products, after one layer of building got cheaper. AI-native is being written in public, and this wave reaches building, selling, support, and the loop between them.",
    caption:
      "Cloud-native settled when someone wrote the definition down. The last cheap wave changed the store. This one reaches the company.",
    wide: wavesWide,
    stack: wavesStack,
  },
};

const ember = "var(--read-accent)";
const emberSoft = "var(--read-accent-soft)";
const muted = "var(--read-muted)";
const card = "var(--read-card)";

function polar(cx, cy, radius, deg) {
  const rad = (deg * Math.PI) / 180;
  return [cx + radius * Math.cos(rad), cy + radius * Math.sin(rad)];
}

function arrowBit(cx, cy, radius, deg, marker) {
  const [x, y] = polar(cx, cy, radius, deg);
  const rad = (deg * Math.PI) / 180;
  const tx = -Math.sin(rad);
  const ty = Math.cos(rad);
  const x1 = x - tx * 11;
  const y1 = y - ty * 11;
  const x2 = x + tx * 2;
  const y2 = y + ty * 2;
  return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${muted}" stroke-width="2" marker-end="url(#${marker})"/>`;
}

function spark(x, y) {
  return `<path d="M${x} ${y - 7} L${x} ${y + 7} M${x - 7} ${y} L${x + 7} ${y} M${x - 5} ${y - 5} L${x + 5} ${y + 5} M${x - 5} ${y + 5} L${x + 5} ${y - 5}" fill="none" stroke="${ink}" stroke-width="1.4" stroke-linecap="round"/>`;
}

function personGlyph(x, y) {
  return `<circle cx="${x}" cy="${y - 5}" r="4.2" fill="none" stroke="${ember}" stroke-width="1.5"/>
    <path d="M${x - 8} ${y + 8} q8-7 16 0" fill="none" stroke="${ember}" stroke-width="1.5" stroke-linecap="round"/>`;
}

function peopleWide(labelId, captionId) {
  const cx = 480;
  const cy = 310;
  const marker = "people-arrow-wide";
  return svg(
    "diagram-wide",
    "0 0 960 720",
    labelId,
    captionId,
    `<defs>
      <marker id="${marker}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 1 L9 5 L0 9 z" fill="${muted}"/>
      </marker>
      <path id="people-arc-top" d="M238 170 A279 279 0 0 1 722 170"/>
      <path id="people-arc-bottom" d="M342 548 A275 275 0 0 0 618 548"/>
    </defs>
    <path d="M${cx} ${cy - 300} A300 300 0 1 1 ${cx - 0.1} ${cy - 300} Z M${cx} ${cy - 258} A258 258 0 1 0 ${cx + 0.1} ${cy - 258} Z" fill="color-mix(in srgb, var(--read-ink) 6%, transparent)" fill-rule="evenodd"/>
    <circle cx="${cx}" cy="${cy}" r="300" fill="none" stroke="${muted}" stroke-width="1.5" stroke-dasharray="5 6"/>
    <circle cx="${cx}" cy="${cy}" r="258" fill="none" stroke="${muted}" stroke-width="1.5" stroke-dasharray="5 6"/>
    <text fill="${muted}" font-family="${sans}" font-size="13" letter-spacing="2.4">
      <textPath href="#people-arc-top" startOffset="50%" text-anchor="middle">SHARED CONTEXT</textPath>
    </text>
    <circle class="people-loop" cx="${cx}" cy="${cy}" r="188" fill="none" stroke="${muted}" stroke-width="2"/>
    <circle class="people-flow" cx="${cx}" cy="${cy}" r="188" fill="none" stroke="${ember}" stroke-width="2" stroke-dasharray="7 16" stroke-linecap="round"/>
    ${arrowBit(cx, cy, 188, -45, marker)}
    ${arrowBit(cx, cy, 188, 45, marker)}
    ${arrowBit(cx, cy, 188, 135, marker)}
    ${arrowBit(cx, cy, 188, 225, marker)}
    <line x1="${cx}" y1="${cy - 94}" x2="${cx}" y2="168" stroke="${ember}" stroke-width="2" stroke-dasharray="5 5"/>
    <line x1="${cx + 94}" y1="${cy}" x2="568" y2="${cy}" stroke="${ember}" stroke-width="2"/>
    <line x1="${cx}" y1="${cy + 94}" x2="${cx}" y2="461" stroke="${ember}" stroke-width="2" stroke-dasharray="5 5"/>
    <line x1="${cx - 94}" y1="${cy}" x2="392" y2="${cy}" stroke="${ember}" stroke-width="2"/>
    <g class="diagram-node" tabindex="0">
      <rect x="380" y="85" width="200" height="74" rx="14" fill="${card}" stroke="${ink}" stroke-width="2"/>
      ${spark(408, 122)}
      <text class="node-title" x="424" y="116" fill="${ink}" font-family="${sans}" font-size="17" font-weight="650">Agents prepare</text>
      <text class="node-sub" x="424" y="138" fill="${muted}" font-family="${sans}" font-size="13">gather, draft, propose</text>
    </g>
    <g class="diagram-node" tabindex="0">
      <rect x="568" y="273" width="200" height="74" rx="14" fill="${emberSoft}" stroke="${ember}" stroke-width="2"/>
      ${personGlyph(596, 310)}
      <text class="node-title" x="612" y="300" fill="${ink}" font-family="${sans}" font-size="15" font-weight="650">A person decides</text>
      <text class="node-sub" x="612" y="318" fill="${muted}" font-family="${sans}" font-size="12">approves, changes</text>
      <text class="node-sub" x="612" y="334" fill="${muted}" font-family="${sans}" font-size="12">or stops</text>
    </g>
    <g class="diagram-node" tabindex="0">
      <rect x="380" y="461" width="200" height="74" rx="14" fill="${card}" stroke="${ink}" stroke-width="2"/>
      ${spark(408, 498)}
      <text class="node-title" x="424" y="492" fill="${ink}" font-family="${sans}" font-size="17" font-weight="650">Agents carry it out</text>
      <text class="node-sub" x="424" y="514" fill="${muted}" font-family="${sans}" font-size="13">send, update, build</text>
    </g>
    <g class="diagram-node" tabindex="0">
      <rect x="192" y="273" width="200" height="74" rx="14" fill="${emberSoft}" stroke="${ember}" stroke-width="2"/>
      ${personGlyph(220, 310)}
      <text class="node-title" x="246" y="300" fill="${ink}" font-family="${sans}" font-size="15" font-weight="650">A person reviews</text>
      <text class="node-sub" x="238" y="318" fill="${muted}" font-family="${sans}" font-size="12">checks the result</text>
      <text class="node-sub" x="238" y="334" fill="${muted}" font-family="${sans}" font-size="12">against the criteria</text>
    </g>
    <circle cx="${cx}" cy="${cy}" r="94" fill="${emberSoft}" stroke="${ember}" stroke-width="3"/>
    <text x="${cx}" y="286" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="24" font-weight="700">People</text>
    <text x="${cx}" y="310" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="17">the criteria</text>
    <text x="${cx}" y="332" text-anchor="middle" fill="${muted}" font-family="${sans}" font-size="13">what is true</text>
    <text x="${cx}" y="350" text-anchor="middle" fill="${muted}" font-family="${sans}" font-size="13">what is worth doing</text>
    <text x="${cx}" y="368" text-anchor="middle" fill="${muted}" font-family="${sans}" font-size="13">what good looks like</text>
    <text x="508" y="202" fill="${ember}" font-family="${serif}" font-size="12" font-style="italic">criteria, written down</text>
    <text x="210" y="200" fill="${muted}" font-family="${serif}" font-size="12" font-style="italic">the result starts the next round</text>
    <g font-family="${sans}" font-size="13" fill="${ink}">
      <rect x="36" y="668" width="14" height="14" rx="3" fill="${emberSoft}" stroke="${ember}"/>
      <text x="56" y="680">People</text>
      <rect x="124" y="668" width="14" height="14" rx="3" fill="${card}" stroke="${ink}"/>
      <text x="144" y="680">Agents</text>
      <line x1="220" y1="675" x2="246" y2="675" stroke="${muted}" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="252" y="680">Shared context</text>
    </g>`
  );
}

function peopleStack(labelId, captionId) {
  const cx = 260;
  const cy = 268;
  const marker = "people-arrow-stack";
  return svg(
    "diagram-stack",
    "0 0 520 640",
    labelId,
    captionId,
    `<defs>
      <marker id="${marker}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 1 L9 5 L0 9 z" fill="${muted}"/>
      </marker>
    </defs>
    <path d="M${cx} ${cy - 215} A215 215 0 1 1 ${cx - 0.1} ${cy - 215} Z M${cx} ${cy - 185} A185 185 0 1 0 ${cx + 0.1} ${cy - 185} Z" fill="color-mix(in srgb, var(--read-ink) 6%, transparent)" fill-rule="evenodd"/>
    <circle cx="${cx}" cy="${cy}" r="215" fill="none" stroke="${muted}" stroke-width="1.5" stroke-dasharray="5 6"/>
    <circle cx="${cx}" cy="${cy}" r="185" fill="none" stroke="${muted}" stroke-width="1.5" stroke-dasharray="5 6"/>
    <text x="${cx}" y="36" text-anchor="middle" fill="${muted}" font-family="${sans}" font-size="14" letter-spacing="1.6">SHARED CONTEXT</text>
    <circle class="people-loop" cx="${cx}" cy="${cy}" r="140" fill="none" stroke="${muted}" stroke-width="2"/>
    <circle class="people-flow" cx="${cx}" cy="${cy}" r="140" fill="none" stroke="${ember}" stroke-width="2" stroke-dasharray="6 14" stroke-linecap="round"/>
    ${arrowBit(cx, cy, 140, -45, marker)}
    ${arrowBit(cx, cy, 140, 45, marker)}
    ${arrowBit(cx, cy, 140, 135, marker)}
    ${arrowBit(cx, cy, 140, 225, marker)}
    <line x1="${cx}" y1="${cy - 64}" x2="${cx}" y2="161" stroke="${ember}" stroke-width="2" stroke-dasharray="4 4"/>
    <line x1="${cx + 64}" y1="${cy}" x2="350" y2="${cy}" stroke="${ember}" stroke-width="2"/>
    <line x1="${cx}" y1="${cy + 64}" x2="${cx}" y2="407" stroke="${ember}" stroke-width="2" stroke-dasharray="4 4"/>
    <line x1="${cx - 64}" y1="${cy}" x2="170" y2="${cy}" stroke="${ember}" stroke-width="2"/>
    <g class="diagram-node" tabindex="0">
      <rect x="170" y="95" width="180" height="66" rx="14" fill="${card}" stroke="${ink}" stroke-width="2"/>
      <text class="node-title" x="${cx}" y="134" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="17" font-weight="650">Agents prepare</text>
    </g>
    <g class="diagram-node" tabindex="0">
      <rect x="350" y="235" width="160" height="66" rx="14" fill="${emberSoft}" stroke="${ember}" stroke-width="2"/>
      <text class="node-title" x="430" y="274" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="16" font-weight="650">A person decides</text>
    </g>
    <g class="diagram-node" tabindex="0">
      <rect x="170" y="407" width="180" height="66" rx="14" fill="${card}" stroke="${ink}" stroke-width="2"/>
      <text class="node-title" x="${cx}" y="446" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="16" font-weight="650">Agents carry it out</text>
    </g>
    <g class="diagram-node" tabindex="0">
      <rect x="10" y="235" width="160" height="66" rx="14" fill="${emberSoft}" stroke="${ember}" stroke-width="2"/>
      <text class="node-title" x="90" y="274" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="16" font-weight="650">A person reviews</text>
    </g>
    <circle cx="${cx}" cy="${cy}" r="64" fill="${emberSoft}" stroke="${ember}" stroke-width="3"/>
    <text x="${cx}" y="262" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="20" font-weight="700">People</text>
    <text x="${cx}" y="286" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="15">the criteria</text>`
  );
}

export function peopleDiagramHtml() {
  const id = "diagram-people";
  const title = "One system, built around people";
  const description =
    "A circle labeled People: the criteria sits at the center. Around it, one loop runs clockwise through four steps of equal size: agents prepare, a person decides, agents carry it out, a person reviews. The result starts the next round. A band around the loop marks shared context, which can take different forms, such as a second brain or the working memory of one agent.";
  const caption =
    "People sit in the middle and supply the criteria. People and agents take turns around one loop, each with a role of its own. The shared context around the loop can take different forms.";
  return `<figure class="diagram diagram-people" id="${id}">
  <p class="diagram-title" id="${id}-title">${title}</p>
  <p class="diagram-desc" id="${id}-desc">${description}</p>
  ${peopleWide(`${id}-title`, `${id}-desc`)}
  ${peopleStack(`${id}-title`, `${id}-desc`)}
  <div class="diagram-forms">
    <p>Shared context can be:</p>
    <ul>
      <li>a second brain</li>
      <li>one agent's memory</li>
      <li>shared notes</li>
    </ul>
  </div>
  <p class="diagram-caption">${caption}</p>
</figure>`;
}

export function carIllustrationHtml() {
  const id = "illustration-car";
  const description =
    "A car drives along a road. Its front half is fully drawn, and its rear half is still a dashed blueprint, with a door and a wheel arriving on dotted paths to be fitted while it moves. A single driver in ember looks ahead.";
  const body = `<g class="car-road">
      <path d="M40 268 H430" fill="none" stroke="${muted}" stroke-width="2" stroke-dasharray="10 12" stroke-linecap="round"/>
      <path d="M700 268 H930" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M470 248 h-28 M482 258 h-22 M494 278 h-18" fill="none" stroke="${muted}" stroke-width="1.5" stroke-linecap="round"/>
    </g>
    <path class="car-path" d="M120 90 C 220 70, 300 120, 470 168" fill="none" stroke="${muted}" stroke-width="1.2" stroke-dasharray="2 5"/>
    <path class="car-path" d="M150 70 C 250 40, 340 90, 560 214" fill="none" stroke="${muted}" stroke-width="1.2" stroke-dasharray="2 5"/>
    <g class="car-part car-door">
      <rect x="96" y="62" width="46" height="34" rx="4" fill="${card}" stroke="${ink}" stroke-width="1.8"/>
      <circle cx="132" cy="79" r="2" fill="${ink}"/>
    </g>
    <g class="car-part car-wheel">
      <circle cx="150" cy="78" r="16" fill="${card}" stroke="${ink}" stroke-width="1.8"/>
      <circle cx="150" cy="78" r="5" fill="none" stroke="${ink}" stroke-width="1.4"/>
    </g>
    <path d="M188 96 l10 6 -8 2" fill="none" stroke="${muted}" stroke-width="1.5" stroke-linejoin="round"/>
    <g class="car-body">
      <path d="M470 214 H610 l46-42 h70 l28 42 H760 v36 H470 z" fill="none" stroke="${muted}" stroke-width="1.6" stroke-dasharray="6 5"/>
      <path d="M610 214 l46-42 h70 l28 42" fill="${card}" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M656 176 v38 h78 l-18-38 z" fill="none" stroke="${ink}" stroke-width="1.6"/>
      <path d="M760 214 h40 v36 h-40" fill="${card}" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>
      <line x1="500" y1="196" x2="560" y2="196" stroke="${muted}" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="500" y1="188" x2="500" y2="204" stroke="${muted}" stroke-width="1"/>
      <line x1="560" y1="188" x2="560" y2="204" stroke="${muted}" stroke-width="1"/>
      <circle cx="520" cy="250" r="24" fill="none" stroke="${muted}" stroke-width="1.6" stroke-dasharray="4 4"/>
      <circle cx="700" cy="250" r="24" fill="${card}" stroke="${ink}" stroke-width="2"/>
      <circle cx="700" cy="250" r="8" fill="none" stroke="${ink}" stroke-width="1.6"/>
    </g>
    <g fill="${ember}">
      <circle cx="690" cy="188" r="7"/>
      <path d="M678 210 q12-10 24 0 v8 h-24 z"/>
      <path d="M676 198 h18" stroke="${ember}" stroke-width="2" stroke-linecap="round"/>
    </g>`;
  const wide = svg("diagram-wide", "0 0 960 360", `${id}-title`, `${id}-desc`, body);
  const stack = svg("diagram-stack", "160 40 640 280", `${id}-title`, `${id}-desc`, body);
  return `<figure class="diagram book-illustration" id="${id}">
  <p class="diagram-title" id="${id}-title">A car that is still being built</p>
  <p class="diagram-desc" id="${id}-desc">${description}</p>
  ${wide}
  ${stack}
  <p class="diagram-caption">Learning to drive a car that is still being built.</p>
</figure>`;
}

export function diagramHtml(name, caption) {
  const figure = FIGURES[name];
  if (!figure) return "";
  const id = `diagram-${name}`;
  const wide = figure.wide(`${id}-title`, `${id}-desc`);
  const stack = figure.stack(`${id}-title`, `${id}-desc`);
  return frame(id, figure.title, figure.description, caption || figure.caption, wide, stack);
}
