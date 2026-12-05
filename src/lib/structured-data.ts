/**
 * JSON-LD for search engines. Person on Home and About, Event for public
 * upcoming dates on Speaking. Book JSON-LD belongs on the book landing.
 */
import { DATED_STAGES } from "@/data/content";
import { ENYA_URL, LINKEDIN_URL, SITE_URL, SUBSTACK_URL, X_URL } from "@/lib/constants";

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Lorenzo de Leo",
    url: SITE_URL,
    image: `${SITE_URL}/images/room/lv-portrait-800.jpg`,
    jobTitle: "Managing Director",
    worksFor: { "@type": "Organization", name: "ENYA Ventures", url: ENYA_URL },
    description:
      "Managing Director of ENYA Ventures, a pre-seed fund being built to invest in AI-native founders across Spanish-speaking Latin America. Speaker and author of The AI-Native Company.",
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
