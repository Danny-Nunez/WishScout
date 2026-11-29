import { downloadProductImage } from "@/lib/ai/images";
import { extractProductMetadata } from "@/lib/url/extract-metadata";
import { searchProductImages } from "@/lib/url/image-search";
import { safeFetchBinary, safeFetchText } from "@/lib/url/fetch-safe";
import { sanitizeUrl } from "@/lib/security/sanitize";
import type { RecommendationItem } from "@/lib/schemas/collections";

function normalizeIncomingImageUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.toLowerCase() === "null" || trimmed.toLowerCase() === "undefined") {
    return null;
  }
  const safe = sanitizeUrl(trimmed);
  if (!safe) return null;

  try {
    const u = new URL(safe);
    const host = u.hostname.toLowerCase();
    if (host.includes("placeholder") || host.includes("example.com")) return null;
    if (/0e0e0e0e|4e0e0e0e|l5l5l5|9g9g9g|xxxx|000000|5z5z5z/i.test(safe)) return null;
    if (host.includes("media-amazon.com") || host.includes("ssl-images-amazon.com")) {
      const id = u.pathname.match(/\/I\/([A-Za-z0-9]+)/)?.[1] ?? "";
      if (/l5l5l5|9g9g9g|xxxx|000000/i.test(id)) return null;
    }
  } catch {
    return null;
  }
  return safe;
}

function isLocalProductImage(url: string | null | undefined): boolean {
  return Boolean(url && url.startsWith("/images/products/"));
}

function isLikelyProductPage(url: string): boolean {
  try {
    const u = new URL(url);
    const host = u.hostname.toLowerCase();
    const path = u.pathname.toLowerCase();
    if (host.includes("amazon.") && /\/dp\/[a-z0-9]{10}/i.test(path)) {
      const asin = path.match(/\/dp\/([a-z0-9]{10})/i)?.[1] ?? "";
      // Reject obviously invented ASINs.
      if (/5z5z5z|9g9g9g|000000|xxxxxx/i.test(asin)) return false;
      return true;
    }
    if (host.includes("walmart.com") && path.includes("/ip/")) return true;
    if (host.includes("target.com") && path.includes("/p/") && /\/A-\d+/i.test(path)) return true;
    if (host.includes("lego.com") && path.includes("/product/")) return true;
    if (host.includes("bestbuy.com") && path.includes("/site/")) return true;
    return false;
  } catch {
    return false;
  }
}

async function imageUrlIsReachable(url: string): Promise<boolean> {
  try {
    const { buffer, contentType } = await safeFetchBinary(url, 1_500_000);
    if (buffer.byteLength < 800) return false;
    const head = buffer.subarray(0, 64).toString("utf8").toLowerCase();
    if (head.includes("<!doctype") || head.includes("<html")) return false;
    if (contentType && !contentType.includes("image") && !contentType.includes("octet-stream")) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function imageFromProductPage(pageUrl: string): Promise<{
  imageUrl: string | null;
  price: number | null;
}> {
  if (!isLikelyProductPage(pageUrl)) return { imageUrl: null, price: null };
  try {
    const fetched = await safeFetchText(pageUrl);
    const meta = extractProductMetadata(fetched.body, fetched.finalUrl);
    const imageUrl = normalizeIncomingImageUrl(meta.imageUrl);
    return {
      imageUrl: imageUrl && (await imageUrlIsReachable(imageUrl)) ? imageUrl : null,
      price: meta.price,
    };
  } catch {
    return { imageUrl: null, price: null };
  }
}

async function imageFromNameSearch(item: RecommendationItem): Promise<string | null> {
  const query = [item.brand, item.name].filter(Boolean).join(" ").trim();
  if (!query) return null;
  try {
    const hits = await searchProductImages(query, 8);
    for (const hit of hits) {
      if (await imageUrlIsReachable(hit.imageUrl)) return hit.imageUrl;
      if (hit.thumbnailUrl && (await imageUrlIsReachable(hit.thumbnailUrl))) {
        return hit.thumbnailUrl;
      }
    }
  } catch {
    // best-effort
  }
  return null;
}

async function mapPool<T, R>(
  items: T[],
  concurrency: number,
  worker: (item: T) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  async function run() {
    while (next < items.length) {
      const index = next;
      next += 1;
      results[index] = await worker(items[index]!);
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(concurrency, Math.max(items.length, 1)) }, () => run()),
  );
  return results;
}

/**
 * Resolve product photos:
 * 1) trusted AI image URL
 * 2) og:image from a real retailer product page
 * 3) Bing image search by product name (when pages block scraping)
 */
export async function resolveRecommendationImages(
  items: RecommendationItem[],
): Promise<RecommendationItem[]> {
  return mapPool(items, 3, async (item) => {
    if (isLocalProductImage(item.imageUrl)) return item;

    let imageUrl = normalizeIncomingImageUrl(item.imageUrl);
    if (imageUrl && !(await imageUrlIsReachable(imageUrl))) imageUrl = null;

    let price = item.advertisedPrice;
    if (!imageUrl || price == null) {
      const pageCandidates = [item.productUrl, ...item.sourceUrls]
        .map((u) => sanitizeUrl(u))
        .filter((u): u is string => Boolean(u));

      for (const pageUrl of pageCandidates.slice(0, 2)) {
        const fromPage = await imageFromProductPage(pageUrl);
        if (!imageUrl && fromPage.imageUrl) imageUrl = fromPage.imageUrl;
        if (price == null && fromPage.price != null) price = fromPage.price;
        if (imageUrl) break;
      }
    }

    if (!imageUrl) {
      imageUrl = await imageFromNameSearch(item);
    }

    if (!imageUrl) {
      return { ...item, imageUrl: null, advertisedPrice: price };
    }

    const local = await downloadProductImage(imageUrl, `disc_${item.id.slice(0, 8)}`);
    return {
      ...item,
      imageUrl: local ?? imageUrl,
      advertisedPrice: price,
    };
  });
}

export function recommendationNeedsImage(item: RecommendationItem): boolean {
  return !isLocalProductImage(item.imageUrl);
}

const imageBackfillInFlight = new Map<
  string,
  Promise<import("@/lib/schemas/collections").RecommendationRun>
>();

export async function ensureRecommendationRunImages(
  run: import("@/lib/schemas/collections").RecommendationRun,
): Promise<import("@/lib/schemas/collections").RecommendationRun> {
  if (!run.items.some(recommendationNeedsImage)) return run;
  const pending = imageBackfillInFlight.get(run.id);
  if (pending) return pending;

  const work = (async () => {
    const { nowIso } = await import("@/lib/schemas/collections");
    const { getRepositories } = await import("@/lib/repositories");
    const items = await resolveRecommendationImages(run.items);
    const next = { ...run, items, updatedAt: nowIso() };
    await getRepositories().recommendations.upsert(next);
    return next;
  })();

  imageBackfillInFlight.set(run.id, work);
  try {
    return await work;
  } finally {
    imageBackfillInFlight.delete(run.id);
  }
}
