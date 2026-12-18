import {
  ARTICLE_JUDGMENT_URL,
  ARTICLE_LATAM_URL,
} from "@/lib/constants";

export const BOOK_HREF = "/ai-native/";
export const BOOK_TITLE = "The AI-Native Company";
export const SPINE =
  "AI-native isn’t the moat. It’s the fastest way to build one.";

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
    line: "Three kinds of company, the definition this book uses, and seven questions to tell how AI-native a company really is.",
    href: "/ai-native/definition/",
  },
  {
    title: "Organization",
    line: "I built my first team of agents as an org chart, and it didn’t work. What I’d do instead, what a person’s job becomes, and how to measure what the work of people and agents is worth.",
    href: "/ai-native/organization/",
  },
  {
    title: "Technology",
    line: "Almost anyone can download the same tools. How a company connects them to its data and its agents, and organizes the whole, is not something you can download. This lens is about the memory at the center of that infrastructure, starting with mine: a second brain every agent reads and writes.",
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
  const introduction: BookLink = { title: "Introduction", href: "/ai-native/introduction/" };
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
    prev: prevPublished ? toLink(prevPublished) : index === 0 ? introduction : book,
    next: nextTopic ? toLink(nextTopic) : undefined,
  };
}

function toLink(topic: BookTopic): BookLink {
  if (topic.href) return { title: topic.title, href: topic.href };
  return { title: topic.title, href: BOOK_HREF, soon: true };
}
