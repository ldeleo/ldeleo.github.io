/**
 * Inline figures for the book. Two layouts each: a wide one and a stacked
 * one. CSS shows one at a time, so only the visible SVG is read aloud.
 * Colors are the reading-theme variables, so light and dark follow the page.
 */

import { PEOPLE_WIDE, PEOPLE_STACK } from "./people-diagram-svg.mjs";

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
    "A circle labeled People, with criteria underneath, sits at the center. Around it, one loop runs clockwise through four steps: agents prepare, a person decides, agents carry it out, a person reviews. The result starts the next round. A dashed band around the loop is labeled shared context, which can take different forms, such as a second brain or the working memory of one agent.";
  const caption =
    "People sit in the middle and supply the criteria. People and agents take turns around one loop, each with a role of its own. The shared context around the loop can be a second brain, one agent's memory or shared notes.";
  return `<figure class="diagram diagram-people" id="${id}">
  <p class="diagram-title" id="${id}-title">${title}</p>
  <p class="diagram-desc" id="${id}-desc">${description}</p>
  ${PEOPLE_WIDE}
  ${PEOPLE_STACK}
  <p class="diagram-caption">${caption}</p>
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
