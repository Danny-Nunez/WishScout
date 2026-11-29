import * as cheerio from "cheerio";
import {
  newId,
  nowIso,
  RecommendationItemSchema,
  type DiscoveryQuery,
  type RecommendationItem,
} from "@/lib/schemas/collections";
import { safeFetchText } from "@/lib/url/fetch-safe";
import { extractProductMetadata } from "@/lib/url/extract-metadata";
import {
  isLikelyProductPageUrl,
  isRetailProductImageUrl,
  productUrlDedupeKey,
} from "@/lib/url/retail-image";
import { retailerFromUrl } from "@/lib/url/retailer-from-url";

type RetailerCategoryCandidate = {
  retailer: "Target" | "Macy's";
  productUrl: string;
  title: string;
  imageUrl: string | null;
  price: number | null;
  brand: string | null;
  sourceCategoryUrl: string;
};

const TOY_INCLUDE_RE =
  /\b(toy|toys|doll|dolls|barbie|lego|plush|squish|squishy|fidget|game|games|playset|figure|figures|stuffed|craft|slime|puzzle|pretend|kitchen|unicorn)\b/i;
const TOY_EXCLUDE_RE =
  /\b(shirt|sweatshirt|hoodie|jean|jeans|dress|pant|pants|legging|leggings|sock|socks|shoe|shoes|boot|boots|sneaker|sneakers|coat|jacket|bra|underwear|top|tops|skirt|shorts|pajama)\b/i;

function normalizeText(value: string | null | undefined): string {
  return (value ?? "").replace(/\s+/g, " ").trim();
}

function parsePrice(value: string | null | undefined): number | null {
  const text = normalizeText(value);
  const match = text.match(/\$?\s*([0-9]+(?:\.[0-9]{2})?)/);
  if (!match) return null;
  const num = Number(match[1]);
  return Number.isFinite(num) ? num : null;
}

function absoluteUrl(raw: string | null | undefined, baseUrl: string): string | null {
  if (!raw) return null;
  try {
    return new URL(raw, baseUrl).toString();
  } catch {
    return null;
  }
}

function imageFromElement(el: cheerio.Cheerio<any>, baseUrl: string): string | null {
  const attrs = [
    el.attr("src"),
    el.attr("data-src"),
    el.attr("data-image"),
    el.attr("data-lazy"),
    el.attr("srcset")?.split(",")[0]?.trim().split(/\s+/)[0],
  ];
  for (const raw of attrs) {
    const url = absoluteUrl(raw, baseUrl);
    if (url && isRetailProductImageUrl(url)) return url;
  }
  return null;
}

function closestCard(anchor: cheerio.Cheerio<any>): cheerio.Cheerio<any> {
  const card = anchor.closest("article, li, [data-test], [data-testid], .product, .product-card");
  return card.length ? card : anchor.parent();
}

function bestTitle(
  anchor: cheerio.Cheerio<any>,
  card: cheerio.Cheerio<any>,
): string {
  const options = [
    anchor.attr("aria-label"),
    anchor.attr("title"),
    card.find("h2, h3, [data-test='product-title'], [data-testid='product-title']").first().text(),
    anchor.text(),
    card.text(),
  ];
  for (const option of options) {
    const text = normalizeText(option);
    if (text.length >= 4) return text;
  }
  return "";
}

function keepToyCandidate(title: string, context: string): boolean {
  const hay = `${title} ${context}`;
  if (TOY_EXCLUDE_RE.test(hay)) return false;
  return TOY_INCLUDE_RE.test(hay);
}

function dedupeCandidates(candidates: RetailerCategoryCandidate[]): RetailerCategoryCandidate[] {
  const seen = new Set<string>();
  const out: RetailerCategoryCandidate[] = [];
  for (const candidate of candidates) {
    const key = productUrlDedupeKey(candidate.productUrl) ?? candidate.productUrl;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(candidate);
  }
  return out;
}

function extractDomCandidates(
  html: string,
  sourceCategoryUrl: string,
  retailer: "Target" | "Macy's",
): RetailerCategoryCandidate[] {
  const $ = cheerio.load(html);
  const candidates: RetailerCategoryCandidate[] = [];
  const hrefNeedle = retailer === "Target" ? "/p/" : "/shop/product/";

  $("a[href]").each((_, node) => {
    const anchor = $(node);
    const href = anchor.attr("href");
    const productUrl = absoluteUrl(href, sourceCategoryUrl);
    if (!productUrl || !productUrl.includes(hrefNeedle) || !isLikelyProductPageUrl(productUrl)) return;

    const card = closestCard(anchor);
    const title = bestTitle(anchor, card);
    const cardText = normalizeText(card.text());
    if (!title || !keepToyCandidate(title, cardText)) return;

    const img =
      imageFromElement(anchor.find("img").first(), sourceCategoryUrl) ||
      imageFromElement(card.find("img").first(), sourceCategoryUrl);
    if (!img) return;

    const priceText =
      normalizeText(
        card
          .find("[data-test='product-price'], [data-testid='price'], .price, .prices, [class*='price']")
          .first()
          .text(),
      ) || cardText;

    candidates.push({
      retailer,
      productUrl,
      title,
      imageUrl: img,
      price: parsePrice(priceText),
      brand: null,
      sourceCategoryUrl,
    });
  });

  return dedupeCandidates(candidates);
}

async function enrichCandidate(candidate: RetailerCategoryCandidate): Promise<RetailerCategoryCandidate> {
  try {
    const page = await safeFetchText(candidate.productUrl);
    const meta = extractProductMetadata(page.body, page.finalUrl);
    return {
      ...candidate,
      title: normalizeText(meta.name) || candidate.title,
      imageUrl:
        (meta.imageUrl && isRetailProductImageUrl(meta.imageUrl) ? meta.imageUrl : null) ||
        candidate.imageUrl,
      price: meta.price ?? candidate.price,
      brand: meta.brand ?? candidate.brand,
      productUrl: page.finalUrl,
    };
  } catch {
    return candidate;
  }
}

function retailerFromCategoryUrl(categoryUrl: string): "Target" | "Macy's" {
  const host = new URL(categoryUrl).hostname.toLowerCase();
  if (host.includes("target.com")) return "Target";
  if (host.includes("macys.com")) return "Macy's";
  throw new Error("Only Target and Macy's category URLs are supported.");
}

export async function discoverRetailerCategoryProducts(params: {
  query: DiscoveryQuery;
  pageSize: number;
  excludeNames: string[];
}): Promise<RecommendationItem[]> {
  const categoryUrl = params.query.retailerCategoryUrl?.trim();
  if (!categoryUrl) return [];

  const retailer = retailerFromCategoryUrl(categoryUrl);
  const page = await safeFetchText(categoryUrl);
  const baseCandidates = extractDomCandidates(page.body, page.finalUrl, retailer);
  if (baseCandidates.length === 0) {
    throw new Error(
      `${retailer} category parsing did not find grounded product cards. Try a different ${retailer} toy page.`,
    );
  }
  const exclude = new Set(params.excludeNames.map((name) => normalizeText(name).toLowerCase()));
  const filtered = baseCandidates
    .filter((candidate) => !exclude.has(normalizeText(candidate.title).toLowerCase()))
    .slice(0, Math.max(params.pageSize * 2, params.pageSize));

  const enriched = await Promise.all(filtered.map((candidate) => enrichCandidate(candidate)));
  const stamp = nowIso();

  const items = enriched
    .filter(
      (candidate) =>
        Boolean(candidate.title) &&
        Boolean(candidate.imageUrl) &&
        isLikelyProductPageUrl(candidate.productUrl) &&
        isRetailProductImageUrl(candidate.imageUrl),
    )
    .slice(0, params.pageSize)
    .map((candidate) =>
      RecommendationItemSchema.parse({
        id: newId(),
        name: candidate.title,
        brand: candidate.brand,
        model: null,
        description: `${candidate.retailer} toy listing from the retailer category page.`,
        imageUrl: candidate.imageUrl,
        category: "Toys",
        recommendedAgeMin: params.query.ageMin ?? null,
        recommendedAgeMax: params.query.ageMax ?? null,
        interests: [...params.query.interests, "toys"],
        advertisedPrice: candidate.price,
        retailer: retailerFromUrl(candidate.productUrl, candidate.retailer),
        productUrl: candidate.productUrl,
        sourceUrls: [candidate.sourceCategoryUrl, candidate.productUrl],
        recommendationReason: `Pulled from ${candidate.retailer}'s toy category page.`,
        researchTimestamp: stamp,
        popularityEvidence: {
          type: "other",
          summary: `${candidate.retailer} toy category page`,
          sourceUrl: candidate.sourceCategoryUrl,
          verified: true,
        },
        suggestionKind: "evidence_backed",
        status: "pending",
        linkedProductId: null,
      }),
    );

  if (items.length === 0) {
    throw new Error(
      `${retailer} returned products, but none passed URL/image validation. Try a different category page.`,
    );
  }

  return items;
}
