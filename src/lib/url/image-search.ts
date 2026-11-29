import { assertSafeFetchUrl } from "@/lib/url/ssrf";
import { sanitizeUrl } from "@/lib/security/sanitize";

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";
const TIMEOUT_MS = 12_000;

export type ImageSearchHit = {
  title: string;
  imageUrl: string;
  thumbnailUrl: string | null;
  score: number;
};

const PREFERRED_HOST_FRAGMENTS = [
  "media-amazon.com",
  "ssl-images-amazon.com",
  "walmartimages.com",
  "target.com",
  "scene7.com",
  "lego.com",
  "toysrus.com",
  "shopify",
  "cdn.shop",
  "alicdn.com",
  "aliexpress",
];

const STOP = new Set([
  "the",
  "and",
  "for",
  "with",
  "kit",
  "set",
  "pack",
  "pcs",
  "piece",
  "pieces",
  "girls",
  "boys",
  "kids",
  "child",
  "children",
  "little",
  "big",
]);

function queryTokens(query: string): string[] {
  return query
    .toLowerCase()
    .split(/[^a-z0-9]+/i)
    .map((t) => t.trim())
    .filter((t) => t.length > 2 && !STOP.has(t));
}

export function scoreImageCandidate(query: string, imageUrl: string, title = ""): number {
  const tokens = queryTokens(query);
  if (tokens.length === 0) return 0;
  const hay = `${title} ${imageUrl}`.toLowerCase();
  let matched = 0;
  for (const token of tokens) {
    if (hay.includes(token)) matched += 1;
  }
  let score = matched * 4;
  try {
    const host = new URL(imageUrl).hostname.toLowerCase();
    if (PREFERRED_HOST_FRAGMENTS.some((frag) => host.includes(frag))) score += 3;
  } catch {
    return 0;
  }
  if (/\.(jpe?g|png|webp)(\?|$)/i.test(imageUrl)) score += 1;
  return score;
}

async function fetchText(url: string, headers: Record<string, string>): Promise<string> {
  const safe = await assertSafeFetchUrl(url);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(safe.toString(), {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers,
    });
    if (!response.ok) throw new Error(`Image search failed (${response.status})`);
    return await response.text();
  } finally {
    clearTimeout(timer);
  }
}

function decodeBingValue(raw: string): string {
  return decodeURIComponent(
    raw
      .replace(/\\u002f/gi, "/")
      .replace(/\\u0026/gi, "&")
      .replace(/&amp;/g, "&")
      .replace(/\+/g, " "),
  );
}

function parseBingHits(html: string, query: string): ImageSearchHit[] {
  const hits: ImageSearchHit[] = [];
  const seen = new Set<string>();

  // Primary: paired murl + title from Bing metadata blobs.
  for (const match of html.matchAll(
    /&quot;murl&quot;:&quot;(https?:[^&]+)&quot;[\s\S]{0,400}?&quot;t&quot;:&quot;([^&]+)&quot;/g,
  )) {
    const imageUrl = sanitizeUrl(decodeBingValue(match[1] ?? ""));
    const title = decodeBingValue(match[2] ?? "");
    if (!imageUrl || seen.has(imageUrl)) continue;
    seen.add(imageUrl);
    const score = scoreImageCandidate(query, imageUrl, title);
    hits.push({ title, imageUrl, thumbnailUrl: null, score });
  }

  // Fallback: mediaurl query params (no title).
  for (const match of html.matchAll(/mediaurl=(https?%3a%2f%2f[^&"'<\s]+)/gi)) {
    let imageUrl: string | null = null;
    try {
      imageUrl = sanitizeUrl(decodeURIComponent((match[1] ?? "").replace(/&amp;/g, "&")));
    } catch {
      imageUrl = sanitizeUrl(match[1] ?? "");
    }
    if (!imageUrl || seen.has(imageUrl)) continue;
    seen.add(imageUrl);
    hits.push({
      title: "",
      imageUrl,
      thumbnailUrl: null,
      score: scoreImageCandidate(query, imageUrl),
    });
  }

  // Prefer strong title/url matches; avoid weak unrelated photos.
  hits.sort((a, b) => b.score - a.score);
  const strong = hits.filter((h) => h.score >= 8);
  if (strong.length > 0) return strong;
  // Soft fallback: at least one distinctive token in the title.
  const soft = hits.filter((h) => {
    const tokens = queryTokens(query);
    const title = h.title.toLowerCase();
    return tokens.some((token) => title.includes(token));
  });
  return soft.slice(0, 6);
}

/** Product-photo lookup via Bing Images HTML (used when retailer pages block scraping). */
export async function searchProductImages(
  query: string,
  limit = 8,
): Promise<ImageSearchHit[]> {
  const q = query.trim().slice(0, 160);
  if (!q) return [];

  const variants = [`${q} product`, q, `${q} box`];
  const merged: ImageSearchHit[] = [];
  const seen = new Set<string>();

  for (const variant of variants) {
    try {
      const landing =
        `https://www.bing.com/images/search?q=${encodeURIComponent(variant)}` +
        `&qft=+filterui:photo-photo&form=HDRSC2`;
      const html = await fetchText(landing, {
        "User-Agent": UA,
        Accept: "text/html,application/xhtml+xml",
      });
      for (const hit of parseBingHits(html, q)) {
        if (seen.has(hit.imageUrl)) continue;
        seen.add(hit.imageUrl);
        merged.push(hit);
      }
      if (merged.length >= limit) break;
    } catch {
      // try next variant
    }
  }

  return merged.sort((a, b) => b.score - a.score).slice(0, limit);
}
