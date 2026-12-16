/**
 * The speaking site and the book are two parts of one domain.
 * A link that stays inside one opens in the same tab.
 * A link that crosses from one to the other opens in a new tab.
 * External links are left to the caller.
 */

const SPEAKING_PATHS = new Set(["/", "/about", "/speaking", "/contact"]);

function stripBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (base && (path === base || path.startsWith(`${base}/`))) {
    path = path.slice(base.length) || "/";
  }
  return path.startsWith("/") ? path : `/${path}`;
}

export function normalizePath(href: string): string {
  const path = stripBase(href.split("#")[0].split("?")[0] || "/");
  if (path === "/") return "/";
  return path.endsWith("/") ? path.slice(0, -1) : path;
}

export function siteOf(href: string): "book" | "speaking" | "other" {
  const path = normalizePath(href);
  if (path === "/ai-native" || path.startsWith("/ai-native/")) return "book";
  if (SPEAKING_PATHS.has(path)) return "speaking";
  return "other";
}

export function crossSiteAttrs(
  href: string,
  currentPath: string,
): { target?: "_blank"; rel?: "noopener noreferrer" } {
  if (/^(https?:|mailto:|tel:)/.test(href)) return {};
  const fromBook = siteOf(currentPath) === "book";
  const to = siteOf(href);
  const crosses = (fromBook && to === "speaking") || (!fromBook && to === "book");
  if (!crosses) return {};
  return { target: "_blank", rel: "noopener noreferrer" };
}
