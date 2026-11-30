import { inferOfferCondition, isQualifyingNewOffer } from "@/lib/pricing/condition";
import { retailerFromUrl } from "@/lib/url/retailer-from-url";
import {
  SovrnApiError,
  type SovrnCompareParams,
  type SovrnConfig,
  type SovrnOfferHit,
  type SovrnProductHit,
  type SovrnRecommendParams,
} from "@/lib/sovrn/types";

const RECOMMEND_URL =
  "https://shopping-gallery.prd-commerce.sovrnservices.com/ai-orchestration/products";
const COMPARE_BASE = "https://comparisons.sovrn.com/api/affiliate/v3.5/sites";
const DEFAULT_MARKET = "usd_en";

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function asString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function asNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value))) {
    return Number(value);
  }
  return null;
}

function asBool(value: unknown): boolean | null {
  return typeof value === "boolean" ? value : null;
}

function pickString(row: Record<string, unknown>, keys: string[]): string | null {
  for (const key of keys) {
    const value = asString(row[key]);
    if (value) return value;
  }
  return null;
}

function pickNumber(row: Record<string, unknown>, keys: string[]): number | null {
  for (const key of keys) {
    const value = asNumber(row[key]);
    if (value != null) return value;
  }
  return null;
}

function merchantName(row: Record<string, unknown>): string | null {
  const nested = asRecord(row.merchant) ?? asRecord(row.retailer);
  if (nested) {
    return (
      pickString(nested, ["name", "merchantName", "displayName", "title"]) ??
      null
    );
  }
  return pickString(row, ["merchant", "merchantName", "retailer", "retailerName"]);
}

export function getSovrnConfig(): SovrnConfig | null {
  const apiKey = process.env.SOVRN_API_KEY?.trim() || "";
  if (!apiKey) return null;
  const secretKey = process.env.SOVRN_SECRET_KEY?.trim() || null;
  return { apiKey, secretKey };
}

export function hasSovrnApiKey(): boolean {
  return Boolean(getSovrnConfig()?.apiKey);
}

export function hasSovrnSecretKey(): boolean {
  return Boolean(getSovrnConfig()?.secretKey);
}

export function formatPriceRange(
  minBudget?: number | null,
  maxBudget?: number | null,
): string | undefined {
  const min =
    typeof minBudget === "number" && Number.isFinite(minBudget) && minBudget > 0
      ? String(Math.floor(minBudget))
      : "*";
  const max =
    typeof maxBudget === "number" && Number.isFinite(maxBudget) && maxBudget > 0
      ? String(Math.ceil(maxBudget))
      : "*";
  if (min === "*" && max === "*") return undefined;
  return `${min}-${max}`;
}

/** Unwrap `https://sovrn.co?u=…` (and similar) back to the merchant destination. */
export function unwrapAffiliateDestination(rawUrl: string | null | undefined): string | null {
  if (!rawUrl) return null;
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "sovrn.co" || host.endsWith(".sovrn.co") || host === "redirect.viglink.com") {
      const dest =
        parsed.searchParams.get("u") ||
        parsed.searchParams.get("out") ||
        parsed.searchParams.get("url");
      if (dest) {
        const decoded = decodeURIComponent(dest);
        return decoded.startsWith("http") ? decoded : null;
      }
    }
    return rawUrl;
  } catch {
    return null;
  }
}

export function affiliateUrl(
  destinationUrl: string,
  options?: { cuid?: string; apiKey?: string },
): string | null {
  const apiKey = options?.apiKey ?? getSovrnConfig()?.apiKey;
  if (!apiKey || !destinationUrl.trim()) return null;
  try {
    const url = new URL("https://sovrn.co");
    url.searchParams.set("key", apiKey);
    url.searchParams.set("u", destinationUrl);
    if (options?.cuid) url.searchParams.set("cuid", options.cuid.slice(0, 32));
    return url.toString();
  } catch {
    return null;
  }
}

function mapRecommendItem(raw: unknown): SovrnProductHit | null {
  const row = asRecord(raw);
  if (!row) return null;
  const name = pickString(row, ["name", "title", "productName"]);
  if (!name) return null;
  const deepLink = pickString(row, ["deepLink", "deeplink", "affiliateUrl", "clickUrl"]);
  const rawSource =
    pickString(row, ["url", "productUrl", "link", "plainlink", "merchantUrl"]) ?? deepLink;
  const sourceUrl = unwrapAffiliateDestination(rawSource) ?? rawSource;
  const imageUrl = pickString(row, [
    "imageURL",
    "imageUrl",
    "thumbnailURL",
    "thumbnailUrl",
    "image",
    "thumbnail",
  ]);
  const salePrice = pickNumber(row, ["salePrice", "price", "currentPrice"]);
  const retailPrice = pickNumber(row, ["retailPrice", "listPrice", "originalPrice"]);
  const retailer =
    merchantName(row) ?? (sourceUrl ? retailerFromUrl(sourceUrl) : null);

  return {
    name,
    brand: pickString(row, ["brand", "brandName"]),
    description: pickString(row, ["description", "summary"]),
    imageUrl,
    sourceUrl,
    retailer,
    originalPrice: retailPrice ?? salePrice,
    salePrice: salePrice ?? retailPrice,
    inStock: asBool(row.inStock),
    deepLink,
  };
}

function collectArrays(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  const root = asRecord(payload);
  if (!root) return [];
  for (const key of [
    "products",
    "results",
    "items",
    "offers",
    "comparisons",
    "data",
    "product",
  ]) {
    const value = root[key];
    if (Array.isArray(value)) return value;
    const nested = asRecord(value);
    if (nested) {
      for (const nestedKey of ["products", "results", "items", "offers"]) {
        if (Array.isArray(nested[nestedKey])) return nested[nestedKey] as unknown[];
      }
    }
  }
  return [];
}

function mapCompareOffer(raw: unknown, fallbackName?: string | null): SovrnOfferHit | null {
  const row = asRecord(raw);
  if (!row) return null;

  const nestedOffers = Array.isArray(row.offers) ? row.offers : null;
  if (nestedOffers) {
    // Product wrapper with offers[] — flatten later via caller.
    return null;
  }

  const rawUrl = pickString(row, [
    "url",
    "productUrl",
    "deepLink",
    "deeplink",
    "link",
    "plainlink",
    "clickUrl",
  ]);
  const url = unwrapAffiliateDestination(rawUrl) ?? rawUrl;
  const price = pickNumber(row, ["salePrice", "price", "salePlace", "currentPrice"]);
  if (!url || price == null || price <= 0) return null;

  const retailer =
    merchantName(row) ??
    pickString(row, ["merchantName", "retailer"]) ??
    retailerFromUrl(url);

  const conditionRaw =
    pickString(row, ["condition", "productCondition", "itemCondition"]) ?? "new";
  const condition = inferOfferCondition({
    condition: conditionRaw,
    notes: pickString(row, ["notes", "description", "title", "name"]),
    url,
  });

  return {
    retailer,
    price,
    shipping: pickNumber(row, ["shipping", "shippingPrice", "shippingCost"]),
    url,
    inStock: asBool(row.inStock) ?? asBool(row.availability),
    currency: pickString(row, ["currency"]) ?? "USD",
    imageUrl: pickString(row, [
      "imageURL",
      "imageUrl",
      "thumbnailURL",
      "thumbnailUrl",
      "image",
      "thumbnail",
    ]),
    productName: pickString(row, ["name", "title", "productName"]) ?? fallbackName ?? null,
    brand: pickString(row, ["brand", "brandName"]),
    condition,
  };
}

function flattenComparePayload(payload: unknown): SovrnOfferHit[] {
  const out: SovrnOfferHit[] = [];
  const seen = new Set<string>();

  const push = (offer: SovrnOfferHit | null) => {
    if (!offer) return;
    if (!isQualifyingNewOffer(offer)) return;
    const key = `${offer.url}|${offer.price}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push(offer);
  };

  for (const item of collectArrays(payload)) {
    const row = asRecord(item);
    if (!row) continue;
    const productName = pickString(row, ["name", "title", "productName"]);
    if (Array.isArray(row.offers)) {
      for (const offer of row.offers) {
        push(mapCompareOffer(offer, productName));
      }
      // Some APIs put price/url on the product itself when only one merchant.
      push(mapCompareOffer(row, productName));
      continue;
    }
    if (Array.isArray(row.merchants)) {
      for (const merchant of row.merchants) {
        push(mapCompareOffer(merchant, productName));
      }
      continue;
    }
    push(mapCompareOffer(row, productName));
  }

  // Single product object at root
  if (out.length === 0) {
    const root = asRecord(payload);
    if (root) push(mapCompareOffer(root));
  }

  return out.sort((a, b) => a.price - b.price);
}

function compareHitsToProducts(offers: SovrnOfferHit[]): SovrnProductHit[] {
  const byUrl = new Map<string, SovrnProductHit>();
  for (const offer of offers) {
    const existing = byUrl.get(offer.url);
    if (existing) continue;
    byUrl.set(offer.url, {
      name: offer.productName || `${offer.retailer} offer`,
      brand: offer.brand,
      description: null,
      imageUrl: offer.imageUrl,
      sourceUrl: offer.url,
      retailer: offer.retailer,
      originalPrice: offer.price,
      salePrice: offer.price,
      inStock: offer.inStock,
      deepLink: offer.url,
    });
  }
  return [...byUrl.values()];
}

async function readJson(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new SovrnApiError(`Sovrn returned non-JSON (${res.status})`, res.status);
  }
}

/**
 * Content → product recommendations (site API key only).
 * Soft-fails to [] when misconfigured or unapproved.
 */
export async function recommendProducts(
  params: SovrnRecommendParams,
): Promise<{ products: SovrnProductHit[]; error?: string }> {
  const config = getSovrnConfig();
  if (!config) return { products: [], error: "SOVRN_API_KEY is not set" };

  const content = params.content.trim();
  const pageUrl = params.pageUrl.trim();
  if (!content || !pageUrl) {
    return { products: [], error: "content and pageUrl are required" };
  }

  const query = new URLSearchParams();
  query.set("apiKey", config.apiKey);
  query.set("pageUrl", pageUrl);
  query.set("numProducts", String(Math.min(50, Math.max(1, params.numProducts ?? 8))));
  query.set("market", params.market?.trim() || DEFAULT_MARKET);
  if (params.priceRange) query.set("priceRange", params.priceRange);
  if (params.includeMerchants) query.set("includeMerchants", params.includeMerchants);
  if (params.excludeMerchants) query.set("excludeMerchants", params.excludeMerchants);
  if (params.cuid) query.set("cuid", params.cuid);

  try {
    const res = await fetch(`${RECOMMEND_URL}?${query.toString()}`, {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        content,
        ...(params.title ? { title: params.title } : {}),
      }),
      cache: "no-store",
    });
    const json = await readJson(res);
    if (!res.ok) {
      const detail =
        asString(asRecord(json)?.detail) ||
        asString(asRecord(json)?.message) ||
        `HTTP ${res.status}`;
      console.warn("[sovrn.recommend]", res.status, detail);
      return { products: [], error: detail };
    }

    const items = Array.isArray(json) ? json : collectArrays(json);
    const products = items
      .map(mapRecommendItem)
      .filter((hit): hit is SovrnProductHit => Boolean(hit));
    return { products };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Recommendation failed";
    console.warn("[sovrn.recommend]", message);
    return { products: [], error: message };
  }
}

/**
 * Keyword / URL / barcode price comparison. Requires SOVRN_SECRET_KEY.
 */
export async function comparePrices(
  params: SovrnCompareParams,
): Promise<{ offers: SovrnOfferHit[]; products: SovrnProductHit[]; error?: string }> {
  const config = getSovrnConfig();
  if (!config) return { offers: [], products: [], error: "SOVRN_API_KEY is not set" };
  if (!config.secretKey) {
    return { offers: [], products: [], error: "SOVRN_SECRET_KEY is not set" };
  }

  const barcode = params.barcode?.trim();
  const plainlink = params.plainlink?.trim();
  const searchKeywords = params.searchKeywords?.trim();
  if (!barcode && !plainlink && !searchKeywords) {
    return {
      offers: [],
      products: [],
      error: "Provide barcode, plainlink, or searchKeywords",
    };
  }

  const market = params.market?.trim() || DEFAULT_MARKET;
  const url = new URL(
    `${COMPARE_BASE}/${encodeURIComponent(config.apiKey)}/compare/prices/${encodeURIComponent(market)}/by/accuracy`,
  );
  if (barcode) url.searchParams.set("barcode", barcode);
  if (plainlink) url.searchParams.set("plainlink", plainlink);
  if (searchKeywords) url.searchParams.set("search-keywords", searchKeywords);
  if (params.excludeKeywords) {
    url.searchParams.set("exclude-keywords", params.excludeKeywords);
  }
  if (params.priceRange) url.searchParams.set("price-range", params.priceRange);
  if (params.limit != null) url.searchParams.set("limit", String(params.limit));
  if (params.sid) url.searchParams.set("sid", params.sid.slice(0, 32));
  if (params.epcSort != null) url.searchParams.set("epc-sort", String(params.epcSort));

  try {
    const res = await fetch(url.toString(), {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `secret ${config.secretKey}`,
      },
      cache: "no-store",
    });
    const json = await readJson(res);
    if (!res.ok) {
      const detail =
        asString(asRecord(json)?.message) ||
        asString(asRecord(json)?.error) ||
        asString(asRecord(json)?.detail) ||
        `HTTP ${res.status}`;
      console.warn("[sovrn.compare]", res.status, detail);
      return { offers: [], products: [], error: detail };
    }

    const offers = flattenComparePayload(json);
    return { offers, products: compareHitsToProducts(offers) };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Price compare failed";
    console.warn("[sovrn.compare]", message);
    return { offers: [], products: [], error: message };
  }
}

/** Optional Link Check — requires secret key. */
export async function checkLink(
  destinationUrl: string,
): Promise<{ ok: boolean; body: unknown; error?: string }> {
  const config = getSovrnConfig();
  if (!config?.secretKey) {
    return { ok: false, body: null, error: "SOVRN_SECRET_KEY is not set" };
  }
  try {
    const url = new URL("https://rest.viglink.com/api/link");
    url.searchParams.set("out", destinationUrl);
    url.searchParams.set("format", "json");
    const res = await fetch(url.toString(), {
      headers: {
        accept: "application/json",
        Authorization: `secret ${config.secretKey}`,
      },
      cache: "no-store",
    });
    const body = await readJson(res);
    if (!res.ok) {
      return {
        ok: false,
        body,
        error: asString(asRecord(body)?.message) || `HTTP ${res.status}`,
      };
    }
    return { ok: true, body };
  } catch (error) {
    return {
      ok: false,
      body: null,
      error: error instanceof Error ? error.message : "Link check failed",
    };
  }
}
