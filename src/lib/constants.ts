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
export const IDENTITY =
  "Managing Director of ENYA Ventures, a pre-seed fund in Miami that invests in AI-native founders in Spanish-speaking Latin America. He runs it as its only human, with AI agents that make it possible for one person to run a full fund.";
export const IDENTITY_FIRST =
  "I'm Managing Director of ENYA Ventures, a pre-seed fund in Miami that invests in AI-native founders in Spanish-speaking Latin America. I run it as its only human, with AI agents that make it possible for one person to run a full fund.";
export const FOOTER_TAGLINE = IDENTITY;

/**
 * Speaking inquiries. LAUNCH BLOCKER: lorenzodeleo.com has no MX records yet,
 * so this address bounces until a forwarding rule to the USA Gmail exists
 * (GoDaddy email forwarding or similar). The form does not depend on it:
 * Web3Forms delivers to the Gmail directly.
 */
export const SPEAKING_EMAIL = "speaking@lorenzodeleo.com";

export const LINKEDIN_URL = "https://www.linkedin.com/in/lorenzodeleo/";
export const X_URL = "https://x.com/LorenzodeLeo_";
export const SUBSTACK_URL = "https://lorenzodeleo.substack.com";
export const ENYA_URL = "https://enya.vc";

export const ARTICLE_JUDGMENT_URL =
  "https://lorenzodeleo.substack.com/p/when-building-gets-cheap-judgment";
export const ARTICLE_AI_NATIVE_URL =
  "https://lorenzodeleo.substack.com/p/whats-an-ai-native-startup";
export const ARTICLE_LATAM_URL =
  "https://lorenzodeleo.substack.com/p/a-compelling-case-for-pre-seed-venture";

export const CTA_PRIMARY = "Invite Lorenzo";
export const CTA_FULL = "Invite Lorenzo to speak";
export const CTA_HREF = "/contact";
export const CTA_BOOK = "Read the book";
export const CTA_BOOK_HREF = "/ai-native";

/**
 * Web3Forms access key — public-safe token that routes the booking form to
 * Lorenzo's inbox. The address itself is also shown, for organizers who prefer mail.
 */
export const WEB3FORMS_ACCESS_KEY = "778c9787-a8c2-422f-8cb9-0ae21af4d276";

/** Contact is reached through the header button, so it is not repeated here. */
export const NAV_LINKS = [
  { href: "/speaking", label: "Speaking" },
  { href: "/ai-native", label: "The Book" },
  { href: "/about", label: "About" },
] as const;

/** Footer keeps Contact, for people who scroll to the bottom looking for it. */
export const FOOTER_LINKS = [...NAV_LINKS, { href: "/contact", label: "Contact" }] as const;

export const PAGE_TITLES = {
  home: "Lorenzo de Leo, speaker on AI-native companies",
  speaking: "AI-native keynotes and workshops | Lorenzo de Leo",
  writing: "The AI-Native Company — Lorenzo de Leo",
  about: "About Lorenzo de Leo",
  book: "The AI-Native Company — Lorenzo de Leo",
  contact: "Invite Lorenzo de Leo to speak",
  espaciotecMetricas: "Catálogo de métricas — EspacioTec 2026",
} as const;

export const PAGE_DESCRIPTIONS = {
  home: "Adding AI to a company is an upgrade. Being AI-native is a redesign. Keynotes, workshops and firesides by Lorenzo de Leo, Managing Director of ENYA Ventures and author of The AI-Native Company.",
  speaking:
    "A keynote for leadership teams, a hands-on workshop for founders and operators, and a fireside on Latin America. In person or virtual, in English, Spanish or Italian. Based in Miami.",
  writing:
    "The AI-Native Company, a living book written in public. AI-native means one hybrid system where humans and agents work at the same level and humans own the judgment. My bet is that the advantage goes to whoever builds it first.",
  about:
    "Lorenzo de Leo is Managing Director of ENYA Ventures, a pre-seed fund in Miami that invests in AI-native founders in Spanish-speaking Latin America. Mathematician, a decade at Rokk3r, author of The AI-Native Company.",
  book: "The AI-Native Company, a living book written in public. Definition is the first chapter.",
  contact:
    "Invite Lorenzo de Leo to speak. Tell him about the event, the audience and the outcome you want, and he'll suggest the session that fits.",
  espaciotecMetricas:
    "Qué métricas mirar según el tipo de negocio y la etapa de tu startup. Referencia de la Masterclass 4 de EspacioTec 2026: 15 tipos de negocio, tres etapas, y qué te dice cada señal.",
} as const;
