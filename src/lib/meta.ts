import { SITE_URL } from "./constants";
import { publicUrl } from "./public-url";

export type PageMeta = {
  title: string;
  description: string;
  path: string;
};

export function canonicalUrl(path: string): string {
  if (path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function ogImageUrl(): string {
  return `${SITE_URL}${publicUrl("/og.jpg")}`;
}

/** 1200×630 share image for /ai-native/ and its chapters. The cover illustration, fitted whole. */
export function bookOgImageUrl(): string {
  return `${SITE_URL}${publicUrl("/images/book/og.jpg")}`;
}
