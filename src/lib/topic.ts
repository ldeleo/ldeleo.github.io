/** GitHub-style heading ids, matching Astro's markdown renderer. */
export function headingSlug(text: string, seen: Map<string, number>): string {
  const base = text
    .trim()
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const count = seen.get(base) ?? 0;
  seen.set(base, count + 1);
  return count === 0 ? base : `${base}-${count}`;
}

/** Keep "AI-native" on one line inside headings and the contents list. */
export function keepCompound(text: string): string {
  return text.replace(/AI-([Nn]ative)/g, "AI\u2011$1");
}

export function topicHeadings(markdown: string): { text: string; id: string; level: number }[] {
  const seen = new Map<string, number>();
  const headings: { text: string; id: string; level: number }[] = [];
  for (const line of markdown.split("\n")) {
    const part = /^<p class="part-divider" id="([^"]+)">(.+?)<\/p>$/.exec(line);
    if (part) {
      headings.push({ text: part[2], id: part[1], level: 1 });
      continue;
    }
    const match = /^(#{2,4})\s+(.+?)\s*$/.exec(line);
    if (!match) continue;
    const text = match[2].replace(/\\/g, "");
    headings.push({ text: text.replace(/(?<=[A-Za-z])'(?=[A-Za-z])/g, "\u2019"), id: headingSlug(text, seen), level: match[1].length });
  }
  return headings;
}

/**
 * Book dates are America/New_York calendar dates, stored as YYYY-MM-DD.
 * Noon UTC is still that same calendar day in New York year-round.
 */
function newYorkInstant(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12));
}

const NEW_YORK = "America/New_York";

/** "2026-12-03" → "Dec 3, 2026". */
export function formatTopicDate(iso: string): string {
  return newYorkInstant(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: NEW_YORK,
  });
}

/** "2026-12-03" → "December 3, 2026". */
export function formatTopicDateLong(iso: string): string {
  return newYorkInstant(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: NEW_YORK,
  });
}

/** Silent-reading rate from Brysbaert, 2019. */
export function readingMinutes(markdown: string): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_[\]()`|-]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 0).length;
  return Math.max(1, Math.round(words / 238));
}

export function workingDefinition(markdown: string): string {
  const match = markdown.match(/^>\s+\*\*(.+?)\*\*\s*$/m);
  return match?.[1] ?? "";
}
