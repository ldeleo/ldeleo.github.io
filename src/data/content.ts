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
    body: "When agents you could run on an ordinary computer arrived at the start of 2026, I built a CMO agent, a CFO agent, and an analyst agent, and recreated my org chart with an agent in every seat. It didn't work. I was using a new tool to rebuild an old model. An AI‑native company asks a different question: if you drew this business from zero today, with AI as part of the operation, what would it look like?",
  },
  {
    id: "why-it-matters",
    index: "03",
    title: "Why it matters",
    body: "Much of what gets called management, the meetings, the handoffs, the controls, exists to stop the broken telephone. An insight from a customer passes along a chain of people, and what ships isn't what the market asked for. When a hybrid system carries that insight from the conversation to the product, most of that risk goes away. The number to watch isn't headcount. It's what each person achieves with AI. When agents execute, a person's value moves to deciding what should exist and catching what the agents miss. AI amplifies what each person brings. It doesn't fill the gaps a team has. It also removes the buffer: you now move faster in the right direction, and just as fast in the wrong one.",
  },
  {
    id: "why-now",
    index: "04",
    title: "Why now",
    body: "Earlier waves made one function cheap at a time: servers, payments, prototyping, content. AI presses on many at once: building, validating, selling, supporting, operating, and learning. When a product goes from two months to two hours, the scarce thing is no longer building. It's judgment about what's worth building. That's why I think we'll see fewer people per company, and many more companies. Starting a company today and leaving AI out of the operating model is no longer a neutral decision. It means accepting a disadvantage from the first day.",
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
  audience: string;
  idea: string;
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
  /** Hand-drawn sketch from the book, same style as the chapters. */
  sketch: { src: string; alt: string };
  /** Optional extra line under the session. */
  extra?: string;
};

export const TALKS: Talk[] = [
  {
    id: "org-chart",
    index: "01",
    format: "Keynote",
    title: "Don't rebuild your org chart with agents",
    audience: "C-level teams and family businesses",
    short: "Most companies add AI to the structure they already have. This keynote is about the redesign.",
    length: "30 to 60 minutes",
    delivery: "In person or virtual",
    languages: "English, Spanish or Italian",
    sketch: {
      src: "/images/book/technology/broken-telephone.webp",
      alt: "Hand-drawn org chart with a small robot in every seat, passing a message down the line by tin-can telephone.",
    },
    idea: "Most companies are adding AI to the structure they already have, and getting an upgrade. This keynote is about the redesign: what a company looks like when it's drawn around AI from the start, and what that means for leaders who can't start from zero.",
    takeaways: [
      "The difference between adding AI and being AI‑native, and why one assistant per seat is the old org chart again.",
      "Where the broken telephone is costing them, and which processes to hand to AI first.",
      "Why output per person is a better measure than headcount, and where human approval has to stay.",
    ],
  },
  {
    id: "from-answers-to-work",
    index: "02",
    format: "Workshop",
    title: "AI-Native Startups: From AI That Answers to AI That Works",
    audience: "founders, operators, and investors",
    idea: "I open the hood on ENYA Ventures and walk the room through how I got here: from automations that switch like railway tracks, to agents that decide, to one second brain that every agent reads and writes. I've moved it between platforms without losing anything, because the asset is the brain, not the agents. What works, what doesn't yet, and what it takes to set something like it up. No technical background needed.",
    short: "I open the hood on the fund I run as its only human, and show what it takes to set something like it up.",
    length: "90 minutes, hands-on",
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
      "A realistic picture of the effort: this isn't plug-and-play, and the value shows up after months of feeding the system and correcting it.",
    ],
  },
  {
    id: "fertile-ground",
    index: "03",
    format: "Fireside or panel",
    title: "Fertile ground: AI‑native companies from Latin America",
    audience: "investors, LPs, corporate venture, and ecosystem builders",
    short: "Why building cheap favors the founders constrained markets have trained, and what that makes possible.",
    length: "30 to 45 minutes",
    delivery: "In person or virtual",
    languages: "English or Spanish",
    sketch: {
      src: "/images/book/car-still-being-built.webp",
      alt: "Hand-drawn small car driving forward while its doors and wheels are still being attached.",
    },
    idea: "AI‑native company-building rewards what constrained markets train founders to do: learn fast, spend little, and don't mistake motion for progress. This conversation is about why that makes Latin America fertile ground, and what kinds of companies it makes possible when building gets cheap.",
    takeaways: [
      "Why constrained markets may favor AI‑native founders more than capital-rich ones do.",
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
export const EARLIER_STAGES = [
  { name: "SXSW", src: "/images/logos/sxsw.svg", scale: 0.9 },
  { name: "London Business School", src: "/images/logos/lbs.svg", scale: 1.6 },
  { name: "Visa", src: "/images/logos/visa.svg", scale: 0.85 },
  { name: "Forbes México", src: "/images/logos/forbes-mx.svg", scale: 0.95 },
  { name: "YPO", src: "/images/logos/ypo.webp", scale: 1 },
  { name: "FGV", src: "/images/logos/fgv.webp", scale: 0.9 },
  { name: "Geneva Business School", src: "/images/logos/geneva.svg", scale: 1.1 },
  { name: "Florida International University", src: "/images/logos/fiu.webp", scale: 1.25 },
  { name: "University of Florida", src: "/images/logos/uf.svg", scale: 0.75 },
  { name: "Startup Grind", src: "/images/logos/startup-grind.webp", scale: 0.85 },
  { name: "OpenExO", src: "/images/logos/openexo.webp", scale: 0.85 },
  { name: "TradeHub Summit", src: "/images/logos/tradehub.svg", scale: 1 },
] as const;

/** Home: three short claims beside the loop. Sharp, not the book. */
export const CLAIMS = [
  "One assistant per seat is the old org chart with a new tool.",
  "The number to watch isn't headcount. It's what each person achieves with AI.",
  "AI amplifies what each person brings. It doesn't fill the gaps a team has.",
];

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
    body: "AI made building cheap. The scarce resource is judgment about what's worth building, and a team aligned on it. Criteria, alignment, and taste are what an AI‑native founding team is for.",
    behind: "Behind the keynote",
  },
  {
    href: ARTICLE_AI_NATIVE_URL,
    title: "What's an AI‑native startup?",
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
