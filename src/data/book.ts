import {
  ARTICLE_JUDGMENT_URL,
  ARTICLE_LATAM_URL,
} from "@/lib/constants";

export const BOOK_HREF = "/ai-native/";
export const BOOK_TITLE = "The AI-Native Company";
export const SPINE =
  "AI-native means one hybrid system where humans and agents work at the same level and humans own the judgment. My bet is that the advantage goes to whoever builds it first.";

export type BookLink = {
  title: string;
  href: string;
  soon?: boolean;
};

export type BookTopic = {
  title: string;
  line: string;
  href?: string;
  /** Earlier writing that belongs to this topic. External. */
  source?: { title: string; href: string };
};

export const BOOK_TOPICS: BookTopic[] = [
  {
    title: "Definition",
    line: "The definition this book uses, three kinds of company, and seven questions about how a company is built. Other people's definitions are at the end, as a reference.",
    href: "/ai-native/definition/",
  },
  {
    title: "Technology",
    line: "Almost anyone can download the same tools, but a company's context is not something you can download. This topic is about where a company's memory lives, who can read it and add to it, and a setup that works well without a second brain.",
    href: "/ai-native/technology/",
  },
  {
    title: "Judgment",
    line: "When an agent does the work, who signs for the result? And what does a company deliberately choose not to automate?",
    source: {
      title: "When building gets cheap, judgment is the company",
      href: ARTICLE_JUDGMENT_URL,
    },
  },
  {
    title: "Organization",
    line: "What a company can look like when it is designed around people and agents together, rather than keeping the old org chart and adding AI to each box, and how to measure what the work of agents is worth.",
    href: "/ai-native/organization/",
  },
  {
    title: "Building",
    line: "Starting a company this way from the first day, or rebuilding an existing one to get there later, and what each path asks of the people doing it.",
  },
  {
    title: "Investing",
    line: "The same design question, seen from Latin America and from the earliest stage of a company, when its construction is still being decided.",
    source: {
      title: "A compelling case for pre-seed venture in Spanish-speaking Latin America",
      href: ARTICLE_LATAM_URL,
    },
  },
];

/** Previous and next stops for a topic slug such as `ai-native/definition`. Unpublished topics are skipped when a published chapter is the real neighbor. */
export function bookNeighbors(slug: string): { prev: BookLink; next?: BookLink } {
  const norm = (value: string) => value.replace(/\/$/, "");
  const index = BOOK_TOPICS.findIndex((topic) => topic.href && norm(topic.href) === norm(`/${slug}`));
  const book: BookLink = { title: "The book", href: BOOK_HREF };
  if (index < 0) {
    const first = BOOK_TOPICS.find((topic) => topic.href);
    return { prev: book, next: first?.href ? { title: first.title, href: first.href } : undefined };
  }
  const earlier = BOOK_TOPICS.slice(0, index).reverse();
  const prevPublished = earlier.find((topic) => topic.href);
  const later = BOOK_TOPICS.slice(index + 1);
  const nextPublished = later.find((topic) => topic.href);
  const nextTopic = nextPublished ?? later[0];
  return {
    prev: prevPublished ? toLink(prevPublished) : book,
    next: nextTopic ? toLink(nextTopic) : undefined,
  };
}

function toLink(topic: BookTopic): BookLink {
  if (topic.href) return { title: topic.title, href: topic.href };
  return { title: topic.title, href: BOOK_HREF, soon: true };
}
