/**
 * Thesis, talks, stages, and essays.
 * The home page is this argument, in order. Other routes reuse the same data.
 */

import {
  ARTICLE_AI_NATIVE_URL,
  ARTICLE_JUDGMENT_URL,
  ARTICLE_LATAM_URL,
} from "@/lib/constants";

export type Belief = {
  id: string;
  index: string;
  title: string;
  body: string;
};

export const BELIEFS: Belief[] = [
  {
    id: "what-it-is",
    index: "01",
    title: "What it is",
    body: "First came the AI that answers: you ask, it replies. Then the AI that helps: you connect your email and calendar, and it does the task. AI‑native is the next step. The company is built as one hybrid system, where humans and agents work at the same level, and humans own the judgment. AI moves from the product into how the company builds, sells, supports customers, and learns. A chatbot in the product, a copilot for sales, an assistant that writes the emails: that is the old structure with a new tool.",
  },
  {
    id: "the-mistake",
    index: "02",
    title: "The mistake",
    body: "When agents you could run on an ordinary computer arrived at the start of 2026, I built a CMO agent, a CFO agent, and an analyst agent, and recreated my org chart with an agent in every seat. It didn’t work. I was using a new tool to rebuild an old model. An AI‑native company asks a different question: if you drew this business from zero today, with AI as part of the operation, what would it look like?",
  },
  {
    id: "why-it-matters",
    index: "03",
    title: "Why it matters",
    body: "Much of what gets called management, the meetings, the handoffs, the controls, exists to stop the broken telephone. An insight from a customer passes along a chain of people, and what ships isn’t what the market asked for. When a hybrid system carries that insight from the conversation to the product, most of that risk goes away. The number to watch isn’t headcount. It’s what each person achieves with AI. When agents execute, a person’s value moves to deciding what should exist and catching what the agents miss. AI amplifies what each person brings. It doesn’t fill the gaps a team has. It also removes the buffer: you now move faster in the right direction, and just as fast in the wrong one.",
  },
  {
    id: "why-now",
    index: "04",
    title: "Why now",
    body: "Earlier waves made one function cheap at a time: servers, payments, prototyping, content. AI presses on many at once: building, validating, selling, supporting, operating, and learning. When a product goes from two months to two hours, the scarce thing is no longer building. It’s judgment about what’s worth building. That’s why I think we’ll see fewer people per company, and many more companies. Starting a company today and leaving AI out of the operating model is no longer a neutral decision. It means accepting a disadvantage from the first day.",
  },
];

export type TalkLink = {
  href: string;
  label: string;
};

export type Talk = {
  id: string;
  index: string;
  /** The one format line. No durations, no run of show. */
  format: string;
  title: string;
  /** Optional second line under the title, smaller. */
  subtitle?: string;
  audience: string;
  /** One paragraph per message. */
  idea: string[];
  takeaways: string[];
  /** Optional proof line, not an agenda. */
  note?: string;
  links?: TalkLink[];
  /** One line for the home card. */
  short: string;
  /** Typical length, from 2026 deliveries. Confirm before launch. */
  length: string;
  /** In person, virtual, or both. */
  delivery: string;
  languages: string;
  /** Hand-drawn sketch from the book. Omitted when a session has no drawing. */
  sketch?: { src: string; alt: string };
  /** Optional extra line under the session. */
  extra?: string;
};

export const TALKS: Talk[] = [
  {
    id: "org-chart",
    index: "01",
    format: "Keynote",
    title: "The new motor in the old factory",
    subtitle: "What electricity can teach us about AI",
    audience: "leadership teams, family businesses, founders and investors",
    short: "What I see most often is AI added to the org chart a company already has. I made the same mistake first. This keynote is about the redesign.",
    length: "30 to 60 minutes",
    delivery: "In person or virtual",
    languages: "English, Spanish or Italian",
    sketch: {
      src: "/images/book/new-motor-old-factory.webp",
      alt: "A hand-drawn steam engine belted to an electric motor, with a small robot hanging from the same line of pulleys.",
    },
    idea: [
      "What I see most often is AI added to the org chart a company already has. More than a century ago, factories did the same with electricity: they swapped the steam engine for an electric motor and kept the old layout. The large gains came only when the plant was redesigned around what electricity made possible.",
      "Organizations are becoming hybrid, people and agents in different roles, and that changes the pace, how work flows and what each role is for. This keynote is about that redesign, and what it asks of the people leading it.",
    ],
    takeaways: [
      "Why one assistant per seat keeps the old org chart, and what to design around instead: goals, shared context, and the places where a person makes the call.",
      "What happens to pace and roles when execution gets cheap.",
      "How to tell an upgrade from a redesign, in any company they look at.",
    ],
  },
  {
    id: "from-answers-to-work",
    index: "02",
    format: "Workshop",
    title: "AI-Native Startups: From AI That Answers to AI That Works",
    audience: "founders, operators, and investors",
    idea: [
      "I open the hood on ENYA Ventures and walk the room through how I got here: from automations that switch like railway tracks, to agents that decide, to one second brain that every agent reads and writes.",
      "Along the way you realize the tools are commodities. The real asset is the brain, not the agents: your data, and the infrastructure you build around it.",
      "What works, what doesn’t yet, and what it takes to set something like it up. No technical background needed.",
    ],
    short: "I open the hood on the fund I’m building as its only human, and show what it takes to set something like it up.",
    length: "90 minutes",
    delivery: "In person",
    languages: "English or Spanish",
    sketch: {
      src: "/images/book/technology/agent-anatomy.webp",
      alt: "Hand-drawn robot with a brain behind a glass head, a cabinet of files in its belly and a telephone in one hand: a brain, a memory and tools.",
    },
    extra: "Also available as an in-company workshop.",
    takeaways: [
      "How to build a shared memory that every agent works from, so the knowledge becomes the asset rather than any single tool.",
      "Why to design agents by objective rather than by job title, and when one agent is better than many.",
      "A realistic picture of the effort: this isn’t plug-and-play, and the value shows up after months of feeding the system and correcting it.",
    ],
  },
  {
    id: "fertile-ground",
    index: "03",
    format: "Fireside or panel",
    title: "Fertile ground: where the next AI-native companies come from",
    audience: "investors, LPs, corporate venture teams and ecosystem builders",
    short: "Why building cheap favors the founders constrained markets have trained, and what that makes possible.",
    length: "30 to 45 minutes",
    delivery: "In person or virtual",
    languages: "English or Spanish",
    sketch: {
      src: "/images/book/fertile-ground-latam.webp",
      alt: "A hand-drawn cracked floor with seedlings coming through, a city skyline on one side and a volcano on the other.",
    },
    idea: [
      "AI‑native company-building rewards what constrained markets train founders to do: learn fast, spend little, and don’t mistake motion for progress.",
      "This conversation is about why that makes Latin America fertile ground, and what kinds of companies it makes possible when building gets cheap.",
    ],
    takeaways: [
      "Why founders trained in constrained markets may have an edge over capital-rich ones when building AI-native.",
      "Where defensibility moves once software is cheap to build: workflows, distribution, operational data, and trust in regulated processes.",
      "Why cheap building means more founders and more companies, and what a small founding team needs most: shared criteria, alignment, and coverage of the business.",
    ],
  },
];

/**
 * Dated stages, newest first. Upcoming dates are public (Luma pages live).
 * Recent = 2026, the AI-native talks. Keep it honest: month, host, city.
 */
export type DatedStage = {
  date: string;
  /** ISO date for <time> and Event structured data. */
  iso: string;
  host: string;
  place: string;
  upcoming?: boolean;
  url?: string;
  /** Session title, for public upcoming dates only. */
  session?: string;
};

export const DATED_STAGES: DatedStage[] = [
  {
    date: "Feb 2027",
    iso: "2027-02-24",
    host: "Venture Week Miami",
    place: "Miami",
    upcoming: true,
    url: "https://luma.com/62jtm2ad",
    session: "AI-Native Startups: From AI That Answers to AI That Works",
  },
  {
    date: "Jan 2027",
    iso: "2027-01-27",
    host: "Venture Summit Miami",
    place: "Miami",
    upcoming: true,
    url: "https://luma.com/d7vjc7c7",
    session: "AI-Native Startups: From AI That Answers to AI That Works",
  },
  { date: "Nov 2026", iso: "2026-11-26", host: "Grupo Bepensa", place: "Mexico, virtual" },
  { date: "Oct 2026", iso: "2026-10-29", host: "Mexico Tech Week, at ISDI", place: "Mexico City" },
  { date: "Oct 2026", iso: "2026-10-27", host: "BTG Pactual, Gran Foro", place: "Bogotá" },
  { date: "Oct 2026", iso: "2026-10-26", host: "Uniandinos", place: "Bogotá" },
  { date: "Sep 2026", iso: "2026-09-22", host: "Banco Davivienda", place: "San Salvador and Tegucigalpa" },
  { date: "Sep 2026", iso: "2026-09-07", host: "Volcano Innovation Summit", place: "Antigua Guatemala" },
];

/**
 * Earlier stages, over the years: innovation, venture building and emerging
 * tech, before the AI-native work. Never describe these as AI-native talks.
 * Up to 12, one color, sized by visual weight.
 */
/** One grid. 2026 hosts are mixed in, not listed first. Ordered by recognition. */
export const SELECTED_STAGES = [
  { name: "SXSW", src: "/images/logos/sxsw.svg", scale: 0.9 },
  { name: "London Business School", src: "/images/logos/lbs.svg", scale: 1.6 },
  { name: "Visa", src: "/images/logos/visa.svg", scale: 0.85 },
  { name: "Forbes México", src: "/images/logos/forbes-mx.svg", scale: 0.95 },
  { name: "YPO", src: "/images/logos/ypo.webp", scale: 1 },
  { name: "Volcano Innovation Summit", src: "/images/logos/volcano.webp", scale: 1 },
  { name: "FGV", src: "/images/logos/fgv.webp", scale: 0.9 },
  { name: "Geneva Business School", src: "/images/logos/geneva.svg", scale: 1.1 },
  { name: "Florida International University", src: "/images/logos/fiu.webp", scale: 1.25 },
  { name: "University of Florida", src: "/images/logos/uf.svg", scale: 0.75 },
  { name: "Banco Davivienda", src: "/images/logos/davivienda.webp", scale: 1 },
  { name: "Startup Grind", src: "/images/logos/startup-grind.webp", scale: 0.85 },
  { name: "BTG Pactual", src: "/images/logos/btg.svg", scale: 0.9 },
  { name: "OpenExO", src: "/images/logos/openexo.webp", scale: 0.85 },
  { name: "TradeHub Summit", src: "/images/logos/tradehub.svg", scale: 1 },
  { name: "Mexico Tech Week", src: "/images/logos/mxtw.svg", scale: 1 },
  { name: "ISDI", src: "/images/logos/isdi.webp", scale: 1 },
  { name: "Uniandinos", src: "/images/logos/uniandinos.svg", scale: 1 },
  { name: "CAAAREM", src: "/images/logos/caaarem.webp", scale: 1 },
  { name: "ASEA", src: "/images/logos/asea.webp", scale: 1 },
  { name: "LIDE", src: "/images/logos/lide.webp", scale: 1 },
  { name: "Cámara de Comercio de Cali", src: "/images/logos/cali.svg", scale: 1 },
  { name: "D3 Bahamas", src: "/images/logos/d3.svg", scale: 1 },
  { name: "EspacioTec", src: "/images/logos/espaciotec.webp", scale: 1 },
] as const;

/** @deprecated Use SELECTED_STAGES. Kept so older imports do not break. */
export const EARLIER_STAGES = SELECTED_STAGES;

/** Home: three lessons from the org-chart mistake. */
export const LESSONS = [
  {
    index: "01",
    title: "Design around goals, not job titles.",
    body: "One assistant per seat is the old org chart with a new tool.",
  },
  {
    index: "02",
    title: "The old measures break.",
    body: "Headcount, hours and output volume each miss something once agents do the work. I’m working out better ones in public, in the book.",
  },
  {
    index: "03",
    title: "In an AI-native company, agents take the execution and people keep the judgment.",
    body: "That means deciding what should exist, what’s good enough, and what the agents missed.",
  },
];

/** Home: three short claims beside the loop. Sharp, not the book. */
export const CLAIMS = LESSONS.map((lesson) => lesson.title);

export type Essay = {
  href: string;
  title: string;
  body: string;
  /** Which talk this essay sits behind. */
  behind: string;
};

export const ESSAYS: Essay[] = [
  {
    href: ARTICLE_JUDGMENT_URL,
    title: "When building gets cheap, judgment is the company",
    body: "AI made building cheap. The scarce resource is judgment about what’s worth building, and a team aligned on it. Criteria, alignment, and taste are what an AI‑native founding team is for.",
    behind: "Behind the keynote",
  },
  {
    href: ARTICLE_AI_NATIVE_URL,
    title: "What’s an AI‑native startup?",
    body: "What the phrase means once you get past the label: a company designed around learning speed and small-team leverage, not a product with AI bolted on. Where the durable advantages move when software gets cheap to build.",
    behind: "Behind the workshop",
  },
  {
    href: ARTICLE_LATAM_URL,
    title: "A compelling case for pre-seed venture in Spanish-speaking Latin America",
    body: "Why the earliest stage in an overlooked region is a serious opportunity right now: the timing, and the founders.",
    behind: "Behind the fireside",
  },
];
