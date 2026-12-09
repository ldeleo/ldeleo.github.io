/**
 * Inline figures for the book. Two layouts each: a wide one and a stacked
 * one. CSS shows one at a time, so only the visible SVG is read aloud.
 * Colors are the reading-theme variables, so light and dark follow the page.
 */

function asset(path) {
  const base = process.env.PREVIEW_BASE === "/preview" ? "/preview" : "";
  return `${base}${path}`;
}

function frame(id, title, description, caption, wide, stack, extraClass = "") {
  const classes = extraClass ? `diagram ${extraClass}` : "diagram";
  return `<figure class="${classes}" id="${id}">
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

function systemPicture(kind) {
  const wide = kind === "wide";
  const file = wide ? "system-wide" : "system-stack";
  const width = wide ? 1280 : 864;
  const height = wide ? 720 : 1152;
  const alt = wide
    ? "A hand-drawn loop. Agents prepare, a person decides, agents carry it out, and a person reviews. Below the loop, a notebook and a folder are labeled shared context."
    : "The same diagram, stacked for a narrow screen: the loop of people and agents, then a notebook and a folder labeled shared context.";
  return `<picture class="diagram-${kind}">
  <source srcset="${asset(`/images/book/definition/${file}.webp`)}" type="image/webp" />
  <img src="${asset(`/images/book/definition/${file}.jpg`)}" width="${width}" height="${height}" alt="${alt}" loading="lazy" decoding="async" />
</picture>`;
}

function systemWide() {
  return systemPicture("wide");
}

function systemStack() {
  return systemPicture("stack");
}

function timelineWide(labelId, captionId) {
  return svg(
    "diagram-wide",
    "0 0 760 160",
    labelId,
    captionId,
    `
    <line x1="40" y1="78" x2="720" y2="78" stroke="${ink}" stroke-width="1.5"/>
    <circle cx="95" cy="78" r="6" fill="var(--read-card)" stroke="${ink}" stroke-width="1.5"/>
    <circle cx="285" cy="78" r="6" fill="var(--read-card)" stroke="${ink}" stroke-width="1.5"/>
    <circle cx="475" cy="78" r="6" fill="var(--read-card)" stroke="${ink}" stroke-width="1.5"/>
    <circle cx="665" cy="78" r="6" fill="var(--read-accent)" stroke="var(--read-accent)" stroke-width="1.5"/>
    <text x="95" y="40" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="16">July 2026</text>
    <text x="95" y="112" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">The essay</text>
    <text x="95" y="132" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="13">from the beginning</text>
    <text x="285" y="40" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="16">November 2026</text>
    <text x="285" y="112" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">Working definition</text>
    <text x="285" y="132" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="13">people and agents</text>
    <text x="475" y="40" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="16">December 1, 2026</text>
    <text x="475" y="112" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">A second brain is one way</text>
    <text x="475" y="132" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="13">not a requirement</text>
    <text x="665" y="40" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="16">December 2, 2026</text>
    <text x="665" y="112" text-anchor="middle" fill="var(--read-muted)" font-family="${sans}" font-size="13">One hybrid system</text>
    <text x="665" y="132" text-anchor="middle" fill="${ink}" font-family="${sans}" font-size="13">humans own the judgment</text>`
  );
}

function timelineStack(labelId, captionId) {
  return svg(
    "diagram-stack",
    "0 0 360 330",
    labelId,
    captionId,
    `
    <line x1="36" y1="28" x2="36" y2="302" stroke="${ink}" stroke-width="1.5"/>
    <circle cx="36" cy="40" r="6" fill="var(--read-card)" stroke="${ink}" stroke-width="1.5"/>
    <text x="56" y="36" fill="${ink}" font-family="${serif}" font-size="16">July 2026</text>
    <text x="56" y="56" fill="var(--read-muted)" font-family="${sans}" font-size="13">The essay · from the beginning</text>
    <circle cx="36" cy="120" r="6" fill="var(--read-card)" stroke="${ink}" stroke-width="1.5"/>
    <text x="56" y="116" fill="${ink}" font-family="${serif}" font-size="16">November 2026</text>
    <text x="56" y="136" fill="var(--read-muted)" font-family="${sans}" font-size="13">Working definition · people and agents</text>
    <circle cx="36" cy="200" r="6" fill="var(--read-card)" stroke="${ink}" stroke-width="1.5"/>
    <text x="56" y="196" fill="${ink}" font-family="${serif}" font-size="16">December 1, 2026</text>
    <text x="56" y="216" fill="var(--read-muted)" font-family="${sans}" font-size="12">A second brain is one way, not a requirement</text>
    <circle cx="36" cy="280" r="6" fill="var(--read-accent)"/>
    <text x="56" y="276" fill="${ink}" font-family="${serif}" font-size="16">December 2, 2026</text>
    <text x="56" y="296" fill="var(--read-muted)" font-family="${sans}" font-size="12">One hybrid system · humans own the judgment</text>`
  );
}

const FIGURES = {
  system: {
    title: "One hybrid system",
    description:
      "People and agents work as one hybrid system, in a loop. Agents carry the execution; a person decides and a person reviews, because humans own the judgment. Under the loop, shared context is drawn as a notebook and a folder: whatever people and agents both read and write.",
    caption:
      "One hybrid system: people and agents share one loop. A person decides and a person reviews. Shared context is whatever they both read and write.",
    wide: systemWide,
    stack: systemStack,
  },
  timeline: {
    title: "How the definition moved",
    description:
      "A timeline of the working definition: the July 2026 essay, built around AI from the beginning; the November 2026 wording, a system of people and agents; December 1, 2026, when a second brain stopped being a requirement; and December 2, 2026, one hybrid system where humans and agents operate at the same level and humans own the judgment.",
    caption:
      "July 2026: the essay. November 2026: people and agents. December 1, 2026: a second brain is one way to hold the context, not a requirement. December 2, 2026: one hybrid system, at the same level, and humans own the judgment.",
    wide: timelineWide,
    stack: timelineStack,
  },
};

/**
 * The landing diagram, "One system, built around people". It is drawn offline
 * (hand-drawn ink paths, text converted to outlines) so it renders the same
 * everywhere, with no web font and no script. Source and generator:
 * scripts/people-diagram/. Colors follow the reading theme with ink-pen fallbacks.
 */
export function peopleDiagramHtml() {
  const id = "diagram-people";
  const title = "One system, built around people";
  const description =
    "A circle labeled People, with criteria underneath, sits at the center. Around it, one loop runs clockwise through four steps: agents prepare, a person decides, agents carry it out, a person reviews. A dashed band around the loop is labeled shared context.";
  const caption =
    "People sit in the middle and supply the criteria. Agents prepare and carry the work out. A person decides and a person reviews. The dashed band is the shared context.";
  const alt =
    "A hand-drawn circle. People and criteria sit in the center. Around them, clockwise: robots labeled agents prepare, people labeled a person decides, robots labeled agents carry it out, and people labeled a person reviews. A dashed ring is labeled shared context.";
  const picture = (kind) => `<picture class="diagram-${kind}">
  <source srcset="${asset("/images/book/people-system.webp")}" type="image/webp" />
  <img src="${asset("/images/book/people-system.jpg")}" width="1280" height="720" alt="${alt}" loading="lazy" decoding="async" />
</picture>`;
  return `<figure class="diagram diagram-people" id="${id}">
  <p class="diagram-title" id="${id}-title">${title}</p>
  <p class="diagram-desc" id="${id}-desc">${description}</p>
  ${picture("wide")}
  ${picture("stack")}
  <p class="diagram-caption">${caption}</p>
</figure>`;
}

export function diagramHtml(name, caption) {
  const figure = FIGURES[name];
  if (!figure) return "";
  const id = `diagram-${name}`;
  const wide = figure.wide(`${id}-title`, `${id}-desc`);
  const stack = figure.stack(`${id}-title`, `${id}-desc`);
  const extra = name === "system" ? "diagram-system" : "";
  return frame(id, figure.title, figure.description, caption || figure.caption, wide, stack, extra);
}
