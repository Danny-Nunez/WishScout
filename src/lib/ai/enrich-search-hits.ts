import * as cheerio from "cheerio";
import { sanitizeText, sanitizeUrl } from "@/lib/security/sanitize";
import { extractProductMetadata } from "@/lib/url/extract-metadata";
import { safeFetchBinary, safeFetchText } from "@/lib/url/fetch-safe";
import { searchProductImages } from "@/lib/url/image-search";
import {
  isLikelyProductPageUrl,
  isRetailProductImageUrl,
  productUrlDedupeKey,
} from "@/lib/url/retail-image";
import type { Category } from "@/lib/schemas/wishlist";

function isAmazonDp(url: string): boolean {
  try {
    const u = new URL(url);
    return (
      /amazon\./i.test(u.hostname) &&
      /\/(?:dp|gp\/product)\/[a-z0-9]{10}/i.test(u.pathname)
    );
  } catch {
    return false;
  }
}

export type EnrichableSearchHit = {
  name: string;
  brand: string | null;
  description: string | null;
  category: Category | null;
  originalPrice: number | null;
  imageUrl: string | null;
  sourceUrl: string | null;
  retailer: string | null;
  preferredSize: string | null;
  whyMatch: string | null;
};

const STOP = new Set([
  "the",
  "and",
  "for",
  "with",
  "from",
  "girls",
  "boys",
  "kids",
  "child",
  "children",
  "size",
  "years",
  "year",
  "pack",
]);

function tokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2 && !STOP.has(t));
}

function overlapCount(a: string[], b: Set<string>): number {
  let n = 0;
  for (const t of a) if (b.has(t)) n += 1;
  return n;
}

/** Page must relate to the query OR to the AI product name (guards wrong Target URLs). */
function pageMatchesQueryOrName(params: {
  query: string;
  aiName: string;
  pageName: string | null;
  blurb?: string | null;
}): boolean {
  const page = params.pageName?.toLowerCase() ?? "";
  if (!page) return false;

  const queryToks = tokens(params.query);
  const aiToks = tokens(params.aiName);
  const pageSet = new Set(tokens(page));
  const blurbSet = new Set(tokens(`${params.blurb ?? ""} ${params.aiName}`));

  const queryHit = overlapCount(queryToks, pageSet);
  const queryBlurbHit = overlapCount(queryToks, blurbSet);
  const aiHit = overlapCount(aiToks, pageSet);

  // Toy/fidget searches must not accept adult apparel pages.
  const queryIsToyish = /\b(squishy|fidget|toy|toys|slime|pop.?it|sensory|squeeze)\b/i.test(
    params.query,
  );
  const pageIsApparel =
    /\b(dress|tunic|cardigan|blouse|sweater|jean|pant|skirt|coat|jacket|lingerie|bra)\b/i.test(
      page,
    );
  if (queryIsToyish && pageIsApparel) return false;

  if (queryIsToyish) {
    const toySignal =
      /\b(squishy|fidget|mochi|needoh|squeeze|sensory|stress.?ball|pop.?it|slime)\b/i.test(
        `${page} ${params.blurb ?? ""} ${params.aiName}`,
      );
    if (toySignal) return true;
  }

  if (queryToks.length > 0 && queryHit >= Math.min(2, queryToks.length)) return true;
  if (queryToks.length > 0 && queryBlurbHit >= Math.min(2, queryToks.length) && aiHit >= 1) {
    return true;
  }
  if (aiToks.length > 0 && (aiHit >= 2 || aiHit / Math.min(aiToks.length, pageSet.size || 1) >= 0.35)) {
    // Reject clear category swaps (fidget blurb on clothing page already handled above).
    if (queryToks.length >= 2 && queryHit === 0 && queryBlurbHit === 0) return false;
    return true;
  }
  return false;
}

const BLOCKED_FALLBACK_IMAGE = /wikipedia|wikimedia|imdb|britannica|getty|shutterstock|facebook|instagram|pinterest|pinimg|youtube|ytimg|tiktok|reddit/i;

/** Image URL the browser can show. Server downloads often fail on retailer CDNs. */
function plausibleImageUrl(url: string | null | undefined): string | null {
  const safe = sanitizeUrl(url);
  if (!safe || BLOCKED_FALLBACK_IMAGE.test(safe)) return null;
  try {
    const parsed = new URL(safe);
    if (parsed.protocol !== "https:") return null;
    const hay = `${parsed.hostname}${parsed.pathname}`.toLowerCase();
    const looksLikeImage =
      isRetailProductImageUrl(safe) ||
      /\.(jpg|jpeg|png|webp|gif|avif)(\?|$)/i.test(parsed.pathname) ||
      /googleusercontent|gstatic|cloudfront|images\.|cdn\.|img\.|media\./i.test(hay);
    return looksLikeImage ? safe : null;
  } catch {
    return null;
  }
}

function pickDisplayImage(candidates: Array<string | null | undefined>): string | null {
  const ranked = candidates
    .map((url) => plausibleImageUrl(url))
    .filter((url): url is string => Boolean(url));
  ranked.sort((a, b) => imageScore(b) - imageScore(a));
  return ranked[0] ?? null;
}

async function reachableImage(
  url: string | null | undefined,
  opts?: { allowNonRetail?: boolean },
): Promise<string | null> {
  const safe = sanitizeUrl(url);
  if (!safe) return null;
  const retailish =
    isRetailProductImageUrl(safe) ||
    /walmartimages|scene7|media-amazon|images-amazon|macysassets|shopify|cdn\.shop/i.test(safe);
  if (!retailish && !opts?.allowNonRetail) return null;
  if (BLOCKED_FALLBACK_IMAGE.test(safe)) return null;
  try {
    const { buffer, contentType } = await safeFetchBinary(safe, 1_500_000);
    if (buffer.byteLength < 8_000) return null;
    const head = buffer.subarray(0, 64).toString("utf8").toLowerCase();
    if (head.includes("<!doctype") || head.includes("<html") || head.includes("unable to")) {
      return null;
    }
    if (contentType && !contentType.includes("image") && !contentType.includes("octet-stream")) {
      return null;
    }
    return safe;
  } catch {
    return null;
  }
}

function imageScore(url: string): number {
  let score = 0;
  if (/\/seo\//i.test(url)) score += 50;
  if (/scene7\.com/i.test(url)) score += 40;
  if (/media-amazon|images-amazon/i.test(url)) score += 40;
  if (/\/asr\//i.test(url)) score -= 30;
  if (/\.svg(\?|$)/i.test(url)) score -= 100;
  if (/spark-icon|flag-usa|wplus|delivery|privacy/i.test(url)) score -= 100;
  if (/odnHeight=117/i.test(url)) score -= 20;
  return score;
}

function collectPageImageCandidates(
  html: string,
  pageUrl: string,
  metaImage: string | null,
): string[] {
  const $ = cheerio.load(html);
  const found: string[] = [];
  const push = (raw: string | null | undefined) => {
    if (!raw) return;
    try {
      const abs = new URL(raw, pageUrl).toString();
      const safe = sanitizeUrl(abs);
      if (safe) found.push(safe);
    } catch {
      // ignore
    }
  };
  push(metaImage);
  $("meta[property='og:image'], meta[name='twitter:image']").each((_, el) => {
    push($(el).attr("content"));
  });
  $("img").each((_, el) => {
    push($(el).attr("src"));
    push($(el).attr("data-src"));
  });
  const unique = [...new Set(found)].filter((url) => {
    if (/\.svg(\?|$)/i.test(url)) return false;
    return (
      isRetailProductImageUrl(url) ||
      /walmartimages|scene7|media-amazon|images-amazon/i.test(url)
    );
  });
  return unique.sort((a, b) => imageScore(b) - imageScore(a));
}

type PageCache = {
  finalUrl: string;
  name: string | null;
  imageCandidates: string[];
  price: number | null;
  brand: string | null;
  retailer: string | null;
};

async function mapPool<T, R>(
  items: T[],
  concurrency: number,
  fn: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next;
      next += 1;
      results[i] = await fn(items[i]!, i);
    }
  }
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

/**
 * Fetch each unique product page, require a live image + query relevance,
 * and use the live page title/price (clear mismatched AI blurbs).
 */
export async function enrichAndVerifySearchHits(
  hits: EnrichableSearchHit[],
  opts?: { query?: string },
): Promise<{ results: EnrichableSearchHit[]; warnings: string[]; dropReasons: string[] }> {
  const query = opts?.query?.trim() || "";
  const warnings: string[] = [];
  const dropReasons: string[] = [];
  const pageCache = new Map<string, PageCache | null>();
  const usedKeys = new Set<string>();

  async function loadPage(url: string): Promise<PageCache | null> {
    const key = productUrlDedupeKey(url) ?? url;
    if (pageCache.has(key)) return pageCache.get(key) ?? null;
    if (!isLikelyProductPageUrl(url)) {
      pageCache.set(key, null);
      return null;
    }
    try {
      const fetched = await safeFetchText(url);
      const meta = extractProductMetadata(fetched.body, fetched.finalUrl);
      const cache: PageCache = {
        finalUrl: fetched.finalUrl || url,
        name: meta.name,
        imageCandidates: collectPageImageCandidates(
          fetched.body,
          fetched.finalUrl || url,
          meta.imageUrl,
        ),
        price: meta.price,
        brand: meta.brand,
        retailer: meta.retailer,
      };
      pageCache.set(key, cache);
      return cache;
    } catch (err) {
      dropReasons.push(
        `fetch-fail:${productUrlDedupeKey(url) ?? url}:${err instanceof Error ? err.message : "error"}`,
      );
      pageCache.set(key, null);
      return null;
    }
  }

  async function resolveFallbackImage(productName: string, direct: string | null) {
    const fromDirect = await reachableImage(direct, { allowNonRetail: true });
    if (fromDirect) return fromDirect;
    try {
      const found = await searchProductImages(productName, 8);
      for (const item of found) {
        const ok = await reachableImage(item.imageUrl, { allowNonRetail: true });
        if (ok) return ok;
        if (item.thumbnailUrl) {
          const thumb = await reachableImage(item.thumbnailUrl, { allowNonRetail: true });
          if (thumb) return thumb;
        }
      }
    } catch {
      // best-effort
    }
    return null;
  }

  const enriched = await mapPool(hits, 4, async (hit) => {
    if (!hit.sourceUrl) {
      dropReasons.push(`no-url:${hit.name.slice(0, 40)}`);
      return null;
    }
    if (!isLikelyProductPageUrl(hit.sourceUrl)) {
      dropReasons.push(`not-product-url:${hit.sourceUrl}`);
      return null;
    }
    const dedupe = productUrlDedupeKey(hit.sourceUrl) ?? hit.sourceUrl;

    const page = await loadPage(hit.sourceUrl);

    // Retailers often block server scrapes. Keep the search listing anyway when
    // the title matches the query and search already gave us a product image.
    if (!page) {
      if (
        !pageMatchesQueryOrName({
          query,
          aiName: hit.name,
          pageName: hit.name,
          blurb: `${hit.description ?? ""} ${hit.whyMatch ?? ""}`,
        })
      ) {
        dropReasons.push(`irrelevant:${dedupe}`);
        return null;
      }
      const imageUrl =
        pickDisplayImage([hit.imageUrl]) ||
        (await resolveFallbackImage(hit.name, hit.imageUrl));
      if (!imageUrl) {
        dropReasons.push(`no-image:${dedupe}`);
        return null;
      }
      const cleanUrl = hit.sourceUrl.split("?")[0]!.replace(/\/$/, "");
      return {
        dedupe,
        pageDedupe: dedupe,
        hit: {
          ...hit,
          name: sanitizeText(hit.name, 200) || hit.name,
          imageUrl,
          sourceUrl: cleanUrl,
          retailer: hit.retailer || (isAmazonDp(hit.sourceUrl) ? "Amazon" : hit.retailer),
        } satisfies EnrichableSearchHit,
      };
    }

    if (
      !pageMatchesQueryOrName({
        query,
        aiName: hit.name,
        pageName: page.name,
        blurb: `${hit.description ?? ""} ${hit.whyMatch ?? ""}`,
      })
    ) {
      dropReasons.push(`irrelevant:${dedupe}`);
      return null;
    }

    const pageDedupe = productUrlDedupeKey(page.finalUrl) ?? page.finalUrl;
    const imageUrl =
      pickDisplayImage([hit.imageUrl, ...page.imageCandidates.slice(0, 6)]) ||
      (await resolveFallbackImage(page.name || hit.name, hit.imageUrl));
    if (!imageUrl) {
      dropReasons.push(`no-image:${pageDedupe}`);
      return null;
    }

    const liveName = sanitizeText(page.name || hit.name, 200) || hit.name;
    // Drop AI blurbs that described a different product (classic fidget text + clothing page).
    const blurbOk =
      !hit.description ||
      overlapCount(tokens(hit.description), new Set(tokens(liveName))) >= 1 ||
      overlapCount(tokens(hit.description), new Set(tokens(query))) >= 1;

    return {
      dedupe,
      pageDedupe,
      hit: {
        ...hit,
        name: liveName,
        brand: page.brand || hit.brand,
        originalPrice: page.price ?? hit.originalPrice,
        imageUrl,
        sourceUrl: (page.finalUrl.split("?")[0] || page.finalUrl).replace(/\/$/, ""),
        retailer: page.retailer || hit.retailer,
        description: blurbOk ? hit.description : null,
        whyMatch: blurbOk ? hit.whyMatch : `Matches “${query || "search"}”.`,
      } satisfies EnrichableSearchHit,
    };
  });

  const results: EnrichableSearchHit[] = [];
  for (const item of enriched) {
    if (!item) continue;
    if (usedKeys.has(item.dedupe) || usedKeys.has(item.pageDedupe)) {
      dropReasons.push(`dup:${item.pageDedupe}`);
      continue;
    }
    usedKeys.add(item.dedupe);
    usedKeys.add(item.pageDedupe);
    results.push(item.hit);
  }

  const dropped = hits.length - results.length;
  if (dropped > 0) {
    warnings.push(
      `Dropped ${dropped} weak result${dropped === 1 ? "" : "s"} (bad URL, missing image, or off-topic page).`,
    );
  }

  return { results, warnings, dropReasons };
}
