/**
 * Turns `[→ Topic: Section title]` into a non-clickable chip.
 * Later topics can become links by reading data-topic and data-section.
 */
import { diagramHtml, peopleDiagramHtml } from "./diagrams.mjs";

const XREF = /\[→\s*([^:\]]+?):\s*([^\]]+?)\]/g;
const TOPIC_REF = /\[(Definition|Technology|Organization|Judgment|Investing)\](?!\()/g;
const TOPIC_HREF = {
  Definition: "/ai-native/definition/",
  Technology: "/ai-native/technology/",
  Organization: "/ai-native/organization/",
};

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function topicRefHtml(topic) {
  const href = TOPIC_HREF[topic];
  if (href) return `<a href="${href}">${escapeHtml(topic)}</a>`;
  return `${escapeHtml(topic)}<span class="soon" title="Coming soon">Coming soon</span>`;
}

function splitText(value) {
  XREF.lastIndex = 0;
  TOPIC_REF.lastIndex = 0;
  const marks = [];
  for (const match of value.matchAll(XREF)) {
    marks.push({ index: match.index ?? 0, length: match[0].length, kind: "xref", match });
  }
  for (const match of value.matchAll(TOPIC_REF)) {
    marks.push({ index: match.index ?? 0, length: match[0].length, kind: "topic", match });
  }
  marks.sort((a, b) => a.index - b.index);
  const parts = [];
  let last = 0;
  for (const mark of marks) {
    if (mark.index < last) continue;
    if (mark.index > last) parts.push({ type: "text", value: value.slice(last, mark.index) });
    if (mark.kind === "xref") {
      const topic = mark.match[1].trim();
      const section = mark.match[2].trim();
      parts.push({
        type: "html",
        value:
          `<span class="xref" title="Coming soon" data-topic="${escapeHtml(topic)}" data-section="${escapeHtml(section)}">` +
          `<span class="xref-topic">${escapeHtml(topic)}</span>` +
          `<span class="xref-section">${escapeHtml(section)}</span>` +
          `<span class="soon">Coming soon</span>` +
          `</span>`,
      });
    } else {
      parts.push({ type: "html", value: topicRefHtml(mark.match[1]) });
    }
    last = mark.index + mark.length;
  }
  if (last < value.length) parts.push({ type: "text", value: value.slice(last) });
  return parts.length ? parts : [{ type: "text", value }];
}

function walk(node) {
  if (!node?.children) return;
  const next = [];
  for (const child of node.children) {
    if (child.type === "text" && (child.value.includes("[→") || TOPIC_REF.test(child.value))) {
      TOPIC_REF.lastIndex = 0;
      const parts = splitText(child.value);
      next.push(...(parts.length ? parts : [child]));
    } else {
      walk(child);
      next.push(child);
    }
  }
  node.children = next;
}

export function remarkXref() {
  return (tree) => walk(tree);
}

export function rehypeTableWrap() {
  return (tree) => wrap(tree);
}

function element(tag, properties, children) {
  return { type: "element", tagName: tag, properties, children };
}

function plain(value) {
  return { type: "text", value };
}

function classList(node) {
  const current = node.properties?.className;
  if (Array.isArray(current)) return current;
  if (typeof current === "string" && current) return current.split(/\s+/);
  return [];
}

function addClass(node, name) {
  node.properties = node.properties ?? {};
  const list = classList(node);
  if (!list.includes(name)) list.push(name);
  node.properties.className = list;
}

function protectHyphen(node) {
  if (!node) return;
  if (node.type === "text" && node.value) {
    node.value = node.value.replace(/AI-([Nn]ative)/g, "AI\u2011$1");
    if (node.value.startsWith("\u201d")) node.value = `\u201c${node.value.slice(1)}`;
    return;
  }
  if (node.children) node.children.forEach(protectHyphen);
}

function nodeText(node) {
  if (!node) return "";
  if (node.type === "text") return node.value;
  if (node.children) return node.children.map(nodeText).join("");
  return "";
}

const KEY_MARKS = [
  "good judgment mostly shows up as mistakes that never happened",
  "I don’t think there is one universal measure.",
];

function markedText(value) {
  const nodes = [];
  let rest = value;
  while (rest) {
    let at = rest.length;
    let hit = "";
    for (const phrase of KEY_MARKS) {
      const index = rest.indexOf(phrase);
      if (index !== -1 && index < at) {
        at = index;
        hit = phrase;
      }
    }
    if (!hit) {
      nodes.push(plain(rest));
      break;
    }
    if (at > 0) nodes.push(plain(rest.slice(0, at)));
    nodes.push(element("mark", { className: ["book-mark"] }, [plain(hit)]));
    rest = rest.slice(at + hit.length);
  }
  return nodes;
}

function keyPointsBox(points) {
  return element("aside", { className: ["key-points"] }, [
    element("p", { className: ["key-points-label"] }, [plain("Key points")]),
    element(
      "ul",
      {},
      points.map((point) => element("li", {}, markedText(point)))
    ),
  ]);
}

function sectionClass(id) {
  const classes = ["topic-section"];
  if (id === "the-map") classes.push("topic-map");
  if (id === "how-the-words-relate") classes.push("topic-compare");
  if (String(id).startsWith("seven-questions")) classes.push("topic-card");
  return classes;
}

function headingId(node, seen) {
  const existing = node.properties?.id;
  if (existing) return existing;
  const base = nodeText(node)
    .trim()
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const count = seen.get(base) ?? 0;
  seen.set(base, count + 1);
  const id = count === 0 ? base : `${base}-${count}`;
  node.properties = node.properties ?? {};
  node.properties.id = id;
  return id;
}

export function rehypeReading() {
  return (tree, file) => {
    const points = file.data?.astro?.frontmatter?.keyPoints ?? [];
    if (tree.type !== "root" || !tree.children) return;

    const out = [];
    let section = null;
    const seen = new Map();
    const flush = () => {
      if (section) out.push(section);
      section = null;
    };

    for (const child of tree.children) {
      if (child.type === "element" && child.tagName === "h1") {
        // The page head already carries the lens title as the page's only H1.
        // The Markdown title only marks where the key points go.
        headingId(child, seen);
        if (points.length) out.push(keyPointsBox(points));
        continue;
      }
      if (child.type === "element" && (child.tagName === "h3" || child.tagName === "h4")) {
        protectHyphen(child);
        headingId(child, seen);
        if (section) section.children.push(child);
        else out.push(child);
        continue;
      }
      if (child.type === "element" && child.tagName === "h2") {
        flush();
        protectHyphen(child);
        const id = headingId(child, seen);
        const classes = sectionClass(id);
        section = element("section", { className: classes }, [child]);
        continue;
      }
      if (section) section.children.push(child);
      else out.push(child);
    }
    flush();
    tree.children = out;
    replaceEmbeds(tree, file);
    annotate(tree);
    labelTables(tree);
    tidyLinks(tree);
  };
}

const CTA = {
  hear: {
    id: "invite-hear",
    text: "If you think it’s wrong, or you’ve seen a case it doesn’t fit, post it and tag me.",
    x: "@LorenzodeLeo_ I’d define AI-native differently: …",
    linkedin: "Lorenzo de Leo, I’d define AI-native differently: …",
  },
  cases: {
    id: "invite-cases",
    text: "If you’re building a company like this, or you know one, post about it and tag me. The strongest cases will make their way into this lens.",
    x: "@LorenzodeLeo_ here’s an AI-native company for your book: [name], because [what makes it AI-native].",
    linkedin: "Lorenzo de Leo, here’s an AI-native company for your book: [name], because [what makes it AI-native].",
  },
  questions: {
    id: "invite-questions",
    text: "If you have a better question for this list, or one of these misled you, post it and tag me. The best ones will change this list.",
    x: "@LorenzodeLeo_ a better question for your AI-native list: …",
    linkedin: "Lorenzo de Leo, a better question for your AI-native list: …",
  },
  setup: {
    id: "invite-setup",
    text: "If you’ve built something like this, or something completely different, post how it’s put together and tag me: where your memory lives, and who reads and writes it.",
    x: "@LorenzodeLeo_ here’s how my AI setup is put together: …",
    linkedin: "Lorenzo de Leo, here’s how my AI setup is put together: …",
  },
  agents: {
    id: "invite-agents",
    text: "If you run several agents, or just one, post how you decided what each one does, and tag me. I’m still learning when to split.",
    x: "@LorenzodeLeo_ how I split work between agents: …",
    linkedin: "Lorenzo de Leo, how I split work between agents: …",
  },
  starter: {
    id: "invite-starter",
    text: "If you try any of this, post where you got stuck and tag me, and say which question I should add to the list.",
    x: "@LorenzodeLeo_ I tried starting a second brain. I got stuck on: …",
    linkedin: "Lorenzo de Leo, I tried starting a second brain. I got stuck on: …",
  },
  teamagent: {
    id: "invite-teamagent",
    text: "If your team runs one agent as a colleague, or you’ve tried a shared memory, post what held up and what didn’t, and tag me.",
    x: "@LorenzodeLeo_ my team runs AI like this: …",
    linkedin: "Lorenzo de Leo, my team runs AI like this: …",
  },
  measure: {
    id: "invite-measure",
    text: "If you run a team that has found a better way to measure what people and agents produce together, or if you think my workflow return is wrong or impractical in a way I haven’t seen, post it and tag me.",
    x: "@LorenzodeLeo_ a better way to measure what people and agents produce together: …",
    linkedin: "Lorenzo de Leo, a better way to measure what people and agents produce together: …",
  },
};

function pageUrl(file, hash) {
  const slug = file.data?.astro?.frontmatter?.slug ?? "";
  const preview = process.env.PREVIEW_BASE === "/preview" ? "/preview" : "";
  return `https://lorenzodeleo.com${preview}/${slug}/${hash}`;
}

function shareHref(kind, text, url) {
  const payload = `${text} ${url}`;
  if (kind === "x") return `https://x.com/intent/post?text=${encodeURIComponent(payload)}`;
  return `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(payload)}`;
}

function newTabSpan() {
  return element("span", { className: ["new-tab"] }, [plain(" (opens in a new tab)")]);
}

function shareLink(kind, label, post, url) {
  return element(
    "a",
    {
      className: ["cta-btn"],
      href: shareHref(kind, post, url),
      target: "_blank",
      rel: ["noopener", "noreferrer"],
      dataShare: kind,
      dataShareText: post,
    },
    [plain(label), newTabSpan()]
  );
}

function ctaBox(kind, file) {
  const spec = CTA[kind];
  const url = pageUrl(file, `#${spec.id}`);
  return element("aside", { className: ["cta-box"], id: spec.id }, [
    element("p", {}, [plain(spec.text)]),
    element("div", { className: ["cta-actions"] }, [
      shareLink("x", "Post on X", spec.x, url),
      shareLink("linkedin", "Post on LinkedIn", spec.linkedin, url),
    ]),
  ]);
}

function moreNote(topic, section) {
  return element("p", { className: ["more-note"] }, [
    element("span", { className: ["soon"], title: "Coming soon" }, [plain("Coming soon")]),
    plain(` More in ${topic}: ${section}`),
  ]);
}

function replaceEmbeds(node, file) {
  if (!node?.children) return;
  node.children = node.children.flatMap((child) => {
    if (child.type === "element" && child.tagName === "p") {
      const text = nodeText(child).trim();
      const cta = text.match(/^\[\[cta:(hear|cases|questions|setup|agents|starter|teamagent|measure)\]\]$/);
      if (cta) return [ctaBox(cta[1], file)];
      const diagram = text.match(/^\[\[diagram:(system|timeline|people)(?:\|([\s\S]+))?\]\]$/);
      if (diagram) return [{ type: "raw", value: diagram[1] === "people" ? peopleDiagramHtml() : diagramHtml(diagram[1], diagram[2]) }];
      const more = text.match(/^\[\[more:([^|\]]+)\|(.+)\]\]$/);
      if (more) return [moreNote(more[1].trim(), more[2].trim())];
    }
    replaceEmbeds(child, file);
    return [child];
  });
}

function labelTables(node) {
  if (!node?.children) return;
  if (node.type === "element" && node.tagName === "table") {
    const headers = [];
    const collect = (current) => {
      if (!current?.children) return;
      for (const child of current.children) {
        if (child.type === "element" && child.tagName === "th") headers.push(nodeText(child).trim());
        else collect(child);
      }
    };
    collect(node);
    let column = 0;
    const mark = (current, inBody) => {
      if (!current?.children) return;
      for (const child of current.children) {
        if (child.type !== "element") continue;
        if (child.tagName === "tbody") mark(child, true);
        else if (child.tagName === "tr" && inBody) {
          column = 0;
          mark(child, true);
        } else if (child.tagName === "td" && inBody) {
          child.properties = child.properties ?? {};
          child.properties.dataLabel = headers[column] || "";
          column += 1;
        } else if (child.tagName !== "thead") mark(child, inBody);
      }
    };
    mark(node, false);
  }
  for (const child of node.children) labelTables(child);
}

function tidyLinks(node) {
  if (!node?.children) return;
  for (const child of node.children) {
    if (child.type === "element" && child.tagName === "a") {
      const label = nodeText(child).replace(/\s*\(opens in a new tab\)\s*/g, "").trim();
      if (label && !/^https?:/i.test(label) && label.length <= 42) addClass(child, "cite");
      const href = child.properties?.href;
      const hrefValue = Array.isArray(href) ? href[0] : href;
      if (typeof hrefValue === "string" && /^https?:/i.test(hrefValue)) {
        child.properties.target = "_blank";
        child.properties.rel = ["noopener", "noreferrer"];
        const marked = child.children?.some(
          (item) => item.type === "element" && classList(item).includes("new-tab")
        );
        if (!marked) child.children.push(newTabSpan());
      }
    }
    tidyLinks(child);
  }
}

function annotate(node) {
  if (!node?.children) return;
  for (const child of node.children) {
    if (child.type === "element" && child.tagName === "p" && nodeText(child).includes("spine of this book")) {
      addClass(child, "spine-callout");
    }
    if (child.type === "element" && child.tagName === "blockquote" && nodeText(child).includes("is built as one hybrid system with humans and agents at its core")) {
      addClass(child, "definition-callout");
    }
    annotate(child);
  }
}

function wrap(node) {
  if (!node?.children) return;
  node.children = node.children.flatMap((child) => {
    wrap(child);
    if (child.type === "element" && child.tagName === "table") {
      return [
        {
          type: "element",
          tagName: "div",
          properties: { className: ["table-wrap"] },
          children: [child],
        },
      ];
    }
    return [child];
  });
}
