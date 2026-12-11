/**
 * JSON-LD for search engines. Person on Home, About and Speaking.
 * Event for public upcoming dates on Speaking. FAQPage for the organizer
 * questions on Speaking, from the same strings the page shows.
 * Book JSON-LD belongs on the book landing.
 *
 * ENYA is being built to invest. Do not say it already invests or backs founders.
 */
import { DATED_STAGES, SELECTED_STAGES, TALKS, type Talk } from "@/data/content";
import {
  ENYA_URL,
  FUND_LINE,
  LINKEDIN_URL,
  SITE_URL,
  SPEAKING_EMAIL,
  SUBSTACK_URL,
  X_URL,
} from "@/lib/constants";

const CONTACT_URL = `${SITE_URL}/contact/`;

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Lorenzo de Leo",
    url: SITE_URL,
    image: `${SITE_URL}/images/room/lv-portrait-800.jpg`,
    jobTitle: "Managing Director",
    worksFor: { "@type": "Organization", name: "ENYA Ventures", url: ENYA_URL },
    description: `Managing Director of ENYA Ventures, ${FUND_LINE}. Speaker and author of The AI-Native Company.`,
    homeLocation: { "@type": "Place", name: "Miami, Florida" },
    knowsLanguage: ["en", "es", "it"],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Complutense de Madrid" },
    sameAs: [LINKEDIN_URL, X_URL, SUBSTACK_URL],
  };
}

export function eventsJsonLd() {
  return DATED_STAGES.filter((s) => s.upcoming && s.url).map((s) => ({
    "@context": "https://schema.org",
    "@type": "Event",
    name: s.session ?? `Lorenzo de Leo at ${s.host}`,
    startDate: s.iso,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: { "@type": "Place", name: s.host, address: s.place },
    performer: { "@type": "Person", name: "Lorenzo de Leo", url: SITE_URL },
    organizer: { "@type": "Organization", name: s.host },
    url: s.url,
  }));
}

export type FaqItem = {
  question: string;
  answer: string;
};

function sessionById(id: string): Talk {
  const talk = TALKS.find((item) => item.id === id);
  if (!talk) throw new Error(`Missing speaking session: ${id}`);
  return talk;
}

function datedList(stages: typeof DATED_STAGES): string {
  return stages.map((stage) => `${stage.date}, ${stage.host}, ${stage.place}`).join("; ");
}

function formatLine(talk: Talk): string {
  const delivery = talk.delivery.charAt(0).toLowerCase() + talk.delivery.slice(1);
  const extra = talk.extra
    ? `, ${talk.extra.charAt(0).toLowerCase()}${talk.extra.slice(1).replace(/\.$/, "")}`
    : "";
  return `${talk.format}: ${talk.length}, ${delivery}${extra}`;
}

/** Visible organizer Q&A. FAQPage JSON-LD must use these strings unchanged. */
export function organizerFaq(): FaqItem[] {
  const keynote = sessionById("org-chart");
  const workshop = sessionById("from-answers-to-work");
  const fireside = sessionById("fertile-ground");
  const keynoteTitle = keynote.subtitle ? `${keynote.title}. ${keynote.subtitle}` : keynote.title;

  return [
    {
      question: "What topics does Lorenzo speak on?",
      answer: `Three sessions. ${keynoteTitle}. What he sees most often is AI added to the org chart a company already has. He made the same mistake first. This keynote is about the redesign. ${workshop.title}. He opens the hood on the fund he is building as its only human, and shows what it takes to set something like it up. ${fireside.title}. Why building cheap favors the founders constrained markets have trained, and why that makes Latin America fertile ground.`,
    },
    {
      question: "What formats does he offer?",
      answer: `${formatLine(keynote)}. ${formatLine(workshop)}. ${formatLine(fireside)}. He is based in Miami and travels to Latin America, the US and Europe.`,
    },
    {
      question: "What languages does he speak in?",
      answer: `He speaks in English, Spanish and Italian. ${keynote.format}: ${keynote.languages}. ${workshop.format}: ${workshop.languages}. ${fireside.format}: ${fireside.languages}.`,
    },
    {
      question: "Where has he spoken before?",
      answer: `Recent stages on this page: ${datedList(DATED_STAGES.filter((stage) => !stage.upcoming))}. Upcoming stages on this page: ${datedList(DATED_STAGES.filter((stage) => stage.upcoming))}. Selected stages on this page: ${SELECTED_STAGES.map((stage) => stage.name).join(", ")}.`,
    },
    {
      question: "How do organizers inquire or book him?",
      answer: `Tell him the event, the date and who’s coming, and he’ll take it from there. The form is at ${CONTACT_URL}. Or write to ${SPEAKING_EMAIL}.`,
    },
  ];
}

export function faqPageJsonLd(items: FaqItem[] = organizerFaq()) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
