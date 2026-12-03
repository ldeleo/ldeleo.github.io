/**
 * Praise wall — the only place quotes live.
 *
 * Real quotes are the host's words, verbatim. Do not edit them.
 * A card with `pending: true` is not a quote yet. It renders with a
 * "Placeholder" label, a dashed frame, and the bracketed line.
 *
 * To publish a pending quote, edit this file only:
 * 1. Replace `quote` with their sentence, in their words and language.
 * 2. Set `attribution` to the line they approved.
 * 3. Set `pending` to false.
 */

export type PraiseItem = {
  /** Stable id. Keep it when the quote text changes. */
  id: string;
  /** The quote, or a bracketed placeholder. */
  quote: string;
  /** Person's name, once they approve being named. */
  name?: string;
  /** Role, once known and approved. */
  role?: string;
  /** Organization or host. */
  org?: string;
  /** Event or city, short. */
  event?: string;
  /**
   * Full credit line when a host has approved one.
   * Used instead of the composed name / org / event line.
   */
  attribution?: string;
  /** True until a real, approved quote replaces the placeholder. */
  pending: boolean;
};

/**
 * English lines are faithful translations of what each host sent in Spanish
 * (Lorenzo, Dec 2: translate faithfully; no "translated" label, no re-approval).
 * Originals are in Brain (events e-d6d2ad820054, e-5244e56f2a4b, e-1f0a5d598c54,
 * Eduardo's dossier, e-2d5b1c9953c4). One quote per organization.
 */
export const PRAISE: PraiseItem[] = [
  {
    id: "volcano",
    quote:
      "Lorenzo opened the stage with energy and a clear idea: Latin America isn't just a market of challenges, it's fertile ground.",
    name: "Janma Bardi",
    role: "Co-Chair & Founder",
    org: "Volcano Summit",
    pending: false,
  },
  {
    id: "davivienda",
    quote:
      "Lorenzo strengthened our value proposition by sharing, with outstanding professionalism, how to turn AI theory into agile, scalable solutions that transform the experience of our customers and users.",
    name: "Andrés Pineda",
    role: "Innovation & Operations Manager",
    org: "Banco Davivienda El Salvador",
    pending: false,
  },
  {
    id: "btg-pactual",
    quote:
      "A talk that put a pragmatic approach to AI on the table, and what it means to be AI-native, as a starting point for the new generation of business leaders.",
    name: "Luisa Plazas",
    role: "Executive Director, Marketing and Communications",
    org: "BTG Pactual Colombia",
    pending: false,
  },
  {
    id: "eduardo-hernandez",
    quote:
      "Lorenzo opened the doors of ENYA Ventures to us and showed us, live, how his fund operates with AI agents. We left with many ideas for applying these tools in our ventures and in our day-to-day work.",
    name: "Eduardo Hernández Fuentes",
    role: "Partner",
    org: "LeapstartMx",
    event: "Mexico Tech Week",
    pending: false,
  },
  {
    id: "search-club-roberto",
    quote:
      "Lorenzo is one of those minds that are always a step ahead, that know what's coming and help you stay in the game.",
    name: "Roberto López Castellanos",
    role: "CEO & Co-Founder",
    org: "Search Club",
    pending: false,
  },
  {
    id: "andrea-arnau",
    quote:
      "Lorenzo's approach to complex concepts is transformative, turning bewildering ideas into empowering knowledge for all audiences.",
    name: "Andrea Arnau",
    role: "Shark Tank investor",
    pending: false,
  },
];

export function praiseById(id: string): PraiseItem {
  const item = PRAISE.find((p) => p.id === id);
  if (!item) throw new Error(`No praise item ${id}`);
  return item;
}

/** "Name, Role · Org · Event" — empty parts drop out. Approved lines use `attribution`. */
export function praiseAttribution(item: PraiseItem): string {
  if (item.attribution) return item.attribution;
  const person = [item.name, item.role].filter(Boolean).join(", ");
  const place = [item.org, item.event].filter(Boolean).join(" · ");
  return [person, place].filter(Boolean).join(" · ");
}
