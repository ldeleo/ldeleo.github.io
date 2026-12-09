/**
 * Single source for site strings and external URLs.
 * Do not redeclare these in components.
 */

export const SITE_URL = "https://lorenzodeleo.com";

export const BRAND_NAME_FULL = "Lorenzo de Leo";
export const BRAND_NAME_SHORT = "Lorenzo de Leo";
/**
 * The one identity line, from the approved bio (drafting rules C5 and V9).
 * Reuse it word for word. Third person for About, footer and metadata;
 * first person for the home hero.
 */
/** The fund is being built. Do not say it already invests, backs, or is backing anyone. */
export const FUND_LINE =
  "a pre-seed fund being built to invest in AI-native founders across Spanish-speaking Latin America";
export const IDENTITY =
  `Managing Director of ENYA Ventures, ${FUND_LINE}. He is building it as its only human, with a team of agents.`;
export const IDENTITY_FIRST =
  "I’m Lorenzo de Leo. I’m building ENYA Ventures, a pre-seed fund for AI-native founders in Spanish-speaking Latin America, as its only human with a team of agents. I speak and write about what that changes.";
export const FOOTER_ROLE = "Managing Director of ENYA Ventures";

/**
 * speaking@lorenzodeleo.com forwards through ImprovMX to brutalpip@gmail.com.
 * Do not show the address on the site until an outside test arrives.
 * The form does not depend on it: Web3Forms delivers to brutalpip@gmail.com.
 */
export const SPEAKING_EMAIL = "speaking@lorenzodeleo.com";

export const LINKEDIN_URL = "https://www.linkedin.com/in/lorenzodeleo/";
export const X_URL = "https://x.com/LorenzodeLeo_";
export const SUBSTACK_URL = "https://lorenzodeleo.substack.com";
export const SUBSTACK_SUBSCRIBE_URL = "https://lorenzodeleo.substack.com/subscribe";
export const ENYA_URL = "https://enya.vc";

export const ARTICLE_JUDGMENT_URL =
  "https://lorenzodeleo.substack.com/p/when-building-gets-cheap-judgment";
export const ARTICLE_AI_NATIVE_URL =
  "https://lorenzodeleo.substack.com/p/whats-an-ai-native-startup";
export const ARTICLE_LATAM_URL =
  "https://lorenzodeleo.substack.com/p/a-compelling-case-for-pre-seed-venture";

export const CTA_PRIMARY = "Invite Lorenzo";
export const CTA_FULL = "Invite Lorenzo to speak";
export const CTA_HREF = "/contact/";
export const CTA_BOOK = "Read the book";
export const CTA_BOOK_HREF = "/ai-native/";

/**
 * Web3Forms access key — public-safe token that routes the booking form to
 * brutalpip@gmail.com. The address is not shown on the site.
 */
export const WEB3FORMS_ACCESS_KEY = "778c9787-a8c2-422f-8cb9-0ae21af4d276";

/** Contact is the header button, last. Order: Speaking, About, The Book, Invite. */
export const NAV_LINKS = [
  { href: "/speaking/", label: "Speaking" },
  { href: "/about/", label: "About" },
  { href: "/ai-native/", label: "The Book" },
] as const;

/** Footer keeps Contact, for people who scroll to the bottom looking for it. */
export const FOOTER_LINKS = [...NAV_LINKS, { href: "/contact/", label: "Contact" }] as const;

export const PAGE_TITLES = {
  home: "Lorenzo de Leo, speaker on AI-native companies",
  speaking: "AI-native keynotes and workshops | Lorenzo de Leo",
  writing: "The AI-Native Company, Lorenzo de Leo",
  about: "About Lorenzo de Leo",
  book: "The AI-Native Company, Lorenzo de Leo",
  contact: "Invite Lorenzo de Leo to speak",
  espaciotecMetricas: "Catálogo de métricas — EspacioTec 2026",
} as const;

export const PAGE_DESCRIPTIONS = {
  home: "People and agents. Different jobs, one system. Keynotes, workshops and firesides by Lorenzo de Leo, Managing Director of ENYA Ventures and author of The AI-Native Company.",
  speaking:
    "A keynote for leadership teams, a hands-on workshop for founders and operators, and a fireside on Latin America. In person or virtual, in English, Spanish or Italian. Based in Miami.",
  writing:
    "The AI-Native Company, a living book written in public. AI-native means one hybrid system with humans and agents at its core, where agents carry the execution and humans own the judgment. My bet is that the advantage goes to whoever builds it first.",
  about:
    "Lorenzo de Leo is Managing Director of ENYA Ventures, a pre-seed fund being built to invest in AI-native founders across Spanish-speaking Latin America. Mathematician, a decade at Rokk3r, author of The AI-Native Company.",
  book: "The AI-Native Company, a living book written in public. Definition is the first lens.",
  contact:
    "Invite Lorenzo de Leo to speak. Tell him the event, the date and who’s coming.",
  espaciotecMetricas:
    "Qué métricas mirar según el tipo de negocio y la etapa de tu startup. Referencia de la Masterclass 4 de EspacioTec 2026: 15 tipos de negocio, tres etapas, y qué te dice cada señal.",
} as const;
