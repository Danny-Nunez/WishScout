import { createHash } from "node:crypto";
import { z } from "zod";
import { getSearchModel, runStructuredAi } from "@/lib/ai/client";
import { CategorySchema } from "@/lib/schemas/wishlist";
import { sanitizeText } from "@/lib/security/sanitize";
import { enrichAndVerifySearchHits } from "@/lib/ai/enrich-search-hits";
import { JULIET_SHOPPING_PROFILE } from "@/lib/shopping/juliet-profile";
import {
  comparePrices,
  formatPriceRange,
  hasSovrnApiKey,
  hasSovrnSecretKey,
  recommendProducts,
  type SovrnProductHit,
} from "@/lib/sovrn";
import {
  isLikelyProductPageUrl,
  productUrlDedupeKey,
} from "@/lib/url/retail-image";

const CATEGORY_LIST = CategorySchema.options.join(", ");

const NON_SHOPPING_DOMAINS = [
  "youtube.com",
  "youtu.be",
  "tiktok.com",
  "instagram.com",
  "pinterest.com",
  "facebook.com",
  "reddit.com",
  "x.com",
  "twitter.com",
  "wikipedia.org",
];

const RETAILER_ALIASES: Array<{
  patterns: RegExp[];
  name: string;
  domains: string[];
}> = [
  { patterns: [/\bulta\b/i, /\bulta\s*beauty\b/i], name: "Ulta", domains: ["ulta.com"] },
  { patterns: [/\bsephora\b/i], name: "Sephora", domains: ["sephora.com"] },
  {
    patterns: [/\bclaire'?s\b/i, /\bclaires\b/i],
    name: "Claire's",
    domains: ["claires.com"],
  },
  { patterns: [/\btarget\b/i], name: "Target", domains: ["target.com"] },
  { patterns: [/\bwalmart\b/i], name: "Walmart", domains: ["walmart.com"] },
  { patterns: [/\bamazon\b/i], name: "Amazon", domains: ["amazon.com"] },
  {
    patterns: [/\bmacy'?s\b/i, /\bmacys\b/i],
    name: "Macy's",
    domains: ["macys.com"],
  },
  {
    patterns: [/\bchildren'?s\s*place\b/i, /\bchildrensplace\b/i],
    name: "The Children's Place",
    domains: ["childrensplace.com"],
  },
  {
    patterns: [/\babercrombie\b/i, /\ba&f\b/i],
    name: "Abercrombie",
    domains: ["abercrombie.com"],
  },
];

const CLOTHING_QUERY_RE =
  /\b(outfit|outfits|dress|dresses|clothes|clothing|apparel|pajama|pajamas|pjs|sweater|skirt|shirt|top|jeans|pants|coat|jacket|hoodie)\b/i;

export type ProductSearchContext = {
  ageMin?: number;
  ageMax?: number;
  genderPreference?: "girl" | "boy" | "unisex" | "unspecified";
  occasion?: string;
  clothingSize?: string | null;
  shoeSize?: string | null;
  minBudget?: number | null;
  maxBudget?: number | null;
  preferredRetailers?: string[];
  /** Minimum shoppable results to return (default 10). */
  minResults?: number;
};

function detectNamedRetailer(query: string): { name: string; domains: string[] } | null {
  for (const entry of RETAILER_ALIASES) {
    if (entry.patterns.some((pattern) => pattern.test(query))) {
      return { name: entry.name, domains: entry.domains };
    }
  }
  return null;
}

function hostMatchesDomains(url: string, domains: string[]): boolean {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "").toLowerCase();
    return domains.some((domain) => host === domain || host.endsWith(`.${domain}`));
  } catch {
    return false;
  }
}

function isNonShoppingUrl(url: string | null | undefined): boolean {
  if (!url) return true;
  return hostMatchesDomains(url, NON_SHOPPING_DOMAINS);
}

const ProductSearchHitSchema = z.object({
  name: z.string(),
  brand: z.string().nullable(),
  description: z.string().nullable(),
  category: CategorySchema.nullable(),
  originalPrice: z.number().nonnegative().nullable(),
  imageUrl: z.string().nullable(),
  sourceUrl: z.string().nullable(),
  retailer: z.string().nullable(),
  preferredSize: z.string().nullable(),
  whyMatch: z.string().nullable(),
});

export type ProductSearchHit = z.infer<typeof ProductSearchHitSchema>;

const MAX_SEARCH_RESULTS = 16;
const DEFAULT_MIN_RESULTS = 10;

const ProductSearchSchema = z.object({
  results: z.array(ProductSearchHitSchema).max(MAX_SEARCH_RESULTS),
  warnings: z.array(z.string()),
});

function mergeContext(partial?: ProductSearchContext) {
  return {
    ageMin: partial?.ageMin ?? JULIET_SHOPPING_PROFILE.ageMin,
    ageMax: partial?.ageMax ?? JULIET_SHOPPING_PROFILE.ageMax,
    genderPreference:
      partial?.genderPreference ?? JULIET_SHOPPING_PROFILE.genderPreference,
    occasion: partial?.occasion ?? JULIET_SHOPPING_PROFILE.occasion,
    clothingSize: partial?.clothingSize ?? JULIET_SHOPPING_PROFILE.clothingSize,
    shoeSize: partial?.shoeSize ?? JULIET_SHOPPING_PROFILE.shoeSize,
    minBudget: partial?.minBudget ?? JULIET_SHOPPING_PROFILE.minBudget,
    maxBudget: partial?.maxBudget ?? JULIET_SHOPPING_PROFILE.maxBudget,
    preferredRetailers:
      partial?.preferredRetailers?.length
        ? partial.preferredRetailers
        : JULIET_SHOPPING_PROFILE.preferredRetailers,
    minResults: partial?.minResults ?? DEFAULT_MIN_RESULTS,
  };
}

function isUsefulAiWarning(message: string): boolean {
  const lower = message.toLowerCase();
  if (lower.includes("set to null")) return false;
  if (lower.includes("missing data")) return false;
  if (lower.includes("ensure valid")) return false;
  if (lower.includes("links and images are missing")) return false;
  if (lower.includes("urls and images are missing")) return false;
  if (lower.includes("could not be matched")) return false;
  if (lower.includes("adjustments were made")) return false;
  if (lower.includes("research notes")) return false;
  if (lower.includes("omitted due to lack")) return false;
  if (lower.includes("consider checking")) return false;
  if (lower.includes("unable to fetch")) return false;
  if (lower.includes("limited image")) return false;
  return true;
}

async function runShoppingPass(params: {
  text: string;
  ctx: ReturnType<typeof mergeContext>;
  namedRetailer: { name: string; domains: string[] } | null;
  excludeNames: string[];
  needCount: number;
  clothingQuery: boolean;
}) {
  const { text, ctx, namedRetailer, excludeNames, needCount, clothingQuery } = params;
  const productOnlyQuery = text
    .replace(
      /\b(ulta(\s*beauty)?|sephora|target|walmart|amazon|claire'?s|claires|kohl'?s|macys|macy'?s|nordstrom|best\s*buy|costco|etsy|lego|disney|hot\s*topic|boxlunch|gamestop|abercrombie(\s*kids)?|a&f|children'?s\s*place)\b/gi,
      "",
    )
    .replace(/\s+/g, " ")
    .trim();

  const excludeBlock =
    excludeNames.length > 0
      ? `\nDo NOT repeat these products:\n- ${excludeNames.slice(0, 40).join("\n- ")}`
      : "";

  const retailerRule = namedRetailer
    ? `- Prioritize ${namedRetailer.name} (${namedRetailer.domains.join(", ")}).`
    : clothingQuery
      ? `- Prefer retailers: ${ctx.preferredRetailers.join(", ")}.`
      : `- Shop the stores that actually sell this product (Amazon, Walmart, Target, brand sites, specialty shops). Do not force clothing retailers.`;

  const clothingRules = clothingQuery
    ? `- This IS a clothing/outfit search. Prefer kids size ${ctx.clothingSize}, ${ctx.genderPreference}, ages ${ctx.ageMin}-${ctx.ageMax}, occasion ${ctx.occasion}.
- preferredSize should be ${ctx.clothingSize} when sold.`
    : `- This is NOT a clothing search. Do NOT return dresses, tunics, cardigans, adult apparel, or Christmas outfits unless the query asks for them.
- Ignore clothing size. preferredSize = null.
- Results MUST match the query topic (e.g. squishy/fidget toys for "squishy fidgets").
- Prefer a direct product page from whatever store sells it (amazon.com/dp/ASIN, walmart.com/ip/ID, target.com/p/..., or a brand product page). Never category or search pages.`;

  const result = await runStructuredAi({
    operation: "product-web-search",
    schema: ProductSearchSchema,
    schemaName: "product_web_search",
    model: getSearchModel(),
    useWebSearch: true,
    shoppingSearch: true,
    webSearchBlockedDomains: NON_SHOPPING_DOMAINS,
    // Enough searches to fill a shopping list, without an open-ended crawl.
    maxWebSearches: 6,
    maxOutputTokens: 4500,
    estimatedInputTokens: 1800,
    instructions: `You are a product shopping search assistant for a kids wishlist (Juliet).
Return buyable products matching the USER QUERY first. Profile is secondary context only.
Categories must be one of: ${CATEGORY_LIST}.
Rules:
- Return exactly ${needCount} DISTINCT products when possible (hard target).
- Shopper context (secondary): ages ${ctx.ageMin}-${ctx.ageMax}, ${ctx.genderPreference}, budget $${ctx.minBudget ?? 0}–$${ctx.maxBudget ?? "any"}.
${clothingRules}
- sourceUrl MUST be a UNIQUE real product detail page copied from web search for THAT exact product. Never reuse one URL across titles. Never category/search pages, YouTube, or gift guides.
- originalPrice = current USD list price when the page shows one, otherwise null. Do not drop a product only because the price is missing.
- imageUrl = the product photo URL copied from that same search result or listing. Do not invent CDN paths.
- description = short blurb about THIS product (under 120 chars).
- whyMatch = why it fits the query (under 100 chars).
- Budget and age are preferences, not filters. Do not discard a matching product because it is outside the budget or not labeled for ages ${ctx.ageMin}-${ctx.ageMax}.
- Never invent products. Keep every distinct product the search actually found.
${retailerRule}${excludeBlock}`,
    input: [
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: `Find ${needCount} shoppable US products for this query.

PRIMARY QUERY (must match): ${text}

Shopper context: ${ctx.genderPreference}, ages ${ctx.ageMin}-${ctx.ageMax}${
              clothingQuery
                ? `, clothing size ${ctx.clothingSize}, ${ctx.occasion}`
                : ", toys/gifts age-appropriate"
            }, budget $${ctx.minBudget ?? 0}-$${ctx.maxBudget ?? "open"}.

Search the live web the way a shopping assistant would, for example:
1) buy ${productOnlyQuery || text}
2) ${productOnlyQuery || text} price
${namedRetailer ? `3) site:${namedRetailer.domains[0]} ${productOnlyQuery || text}` : `3) ${productOnlyQuery || text} toy OR product`}
${clothingQuery ? `4) "${text}" girls size ${ctx.clothingSize}` : ""}

Each result needs its own product detail page URL and the image URL from that listing.
Skip search pages, category pages, and videos. A missing price is fine.

Query: ${text}`,
          },
        ],
      },
    ],
  });

  return result;
}

/** When the model only found category pages, resolve product names to Amazon detail URLs. */
async function resolveAmazonUrlsForNames(params: {
  query: string;
  names: string[];
  needCount: number;
}) {
  const names = params.names.slice(0, 14);
  if (names.length === 0) return null;

  return runStructuredAi({
    operation: "product-web-search",
    schema: ProductSearchSchema,
    schemaName: "product_web_search",
    model: getSearchModel(),
    useWebSearch: true,
    shoppingSearch: true,
    webSearchBlockedDomains: NON_SHOPPING_DOMAINS,
    maxWebSearches: 3,
    maxOutputTokens: 2800,
    estimatedInputTokens: 1600,
    instructions: `Resolve kids products to real Amazon product detail pages.
Return up to ${params.needCount} products.
Every sourceUrl MUST be https://www.amazon.com/dp/ASIN (or /gp/product/ASIN).
Include listing imageUrl from media-amazon when possible, USD price, short description.
No category/search pages. No clothing unless the query is clothing.`,
    input: [
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: `Query: ${params.query}

Find Amazon product pages for these (or closely related) items:
${names.map((n) => `- ${n}`).join("\n")}

Also add similar buyable matches for "${params.query}" if needed to reach ${params.needCount} results.
Only amazon.com/dp/... URLs.`,
          },
        ],
      },
    ],
  });
}

function sovrnHitToSearchHit(
  hit: SovrnProductHit,
  clothingQuery: boolean,
  clothingSize: string | null,
): ProductSearchHit | null {
  const sourceUrl = hit.sourceUrl || hit.deepLink;
  if (!sourceUrl || !isLikelyProductPageUrl(sourceUrl)) return null;
  const price = hit.salePrice ?? hit.originalPrice;
  return {
    name: hit.name,
    brand: hit.brand,
    description: hit.description,
    category: null,
    originalPrice: price,
    imageUrl: hit.imageUrl,
    sourceUrl,
    retailer: hit.retailer,
    preferredSize: clothingQuery ? clothingSize : null,
    whyMatch: "Sovrn Commerce match",
  };
}

async function searchSovrnFirstPass(params: {
  text: string;
  ctx: ReturnType<typeof mergeContext>;
  clothingQuery: boolean;
  needCount: number;
}): Promise<{ hits: ProductSearchHit[]; warnings: string[] }> {
  const { text, ctx, clothingQuery, needCount } = params;
  const warnings: string[] = [];
  if (!hasSovrnApiKey()) return { hits: [], warnings };

  const priceRange = formatPriceRange(ctx.minBudget, ctx.maxBudget);
  let products: SovrnProductHit[] = [];

  if (hasSovrnSecretKey()) {
    const compared = await comparePrices({
      searchKeywords: text,
      priceRange,
      limit: Math.min(16, Math.max(needCount, 8)),
      market: "usd_en",
    });
    if (compared.error) {
      warnings.push(`Sovrn compare skipped: ${compared.error}`);
    }
    products = compared.products;
  }

  if (products.length === 0) {
    const pageUrl = `wishscout/search/${createHash("sha1")
      .update(`${text}|${priceRange ?? ""}|${ctx.minResults}`)
      .digest("hex")
      .slice(0, 16)}`;
    const recommended = await recommendProducts({
      content: [
        `Find shoppable products for: ${text}.`,
        `Age ${ctx.ageMin}-${ctx.ageMax}, preference ${ctx.genderPreference}, occasion ${ctx.occasion}.`,
        ctx.preferredRetailers.length
          ? `Preferred retailers: ${ctx.preferredRetailers.join(", ")}.`
          : "",
        clothingQuery && ctx.clothingSize ? `Clothing size ${ctx.clothingSize}.` : "",
      ]
        .filter(Boolean)
        .join(" "),
      pageUrl,
      title: text.slice(0, 80),
      numProducts: Math.min(50, Math.max(needCount, 8)),
      market: "usd_en",
      priceRange,
    });
    if (recommended.error) {
      warnings.push(`Sovrn recommend skipped: ${recommended.error}`);
    }
    products = recommended.products;
  }

  const hits = products
    .map((hit) => sovrnHitToSearchHit(hit, clothingQuery, ctx.clothingSize ?? null))
    .filter((hit): hit is ProductSearchHit => Boolean(hit));

  if (hits.length > 0) {
    warnings.push(`Sovrn returned ${hits.length} candidate product(s).`);
  }
  return { hits, warnings };
}

/**
 * Web-search for shoppable products using Juliet's discovery profile context.
 * Query-first (not clothing-forced). Verifies live URLs/images.
 * Tries Sovrn Commerce first when configured, then OpenAI web search.
 */
export async function searchProductsOnWeb(
  query: string,
  context?: ProductSearchContext,
) {
  const text = sanitizeText(query, 200);
  if (!text) throw new Error("Enter a company or product to search for.");

  const ctx = mergeContext(context);
  const namedRetailer = detectNamedRetailer(text);
  const clothingQuery = CLOTHING_QUERY_RE.test(text);
  const minResults = Math.min(MAX_SEARCH_RESULTS, Math.max(1, ctx.minResults));

  const rawHits: ProductSearchHit[] = [];
  const verifiedNames = new Set<string>();
  const verifiedUrls = new Set<string>();
  const rejectedUrls = new Set<string>();
  const warnings: string[] = [];
  let usage = { inputTokens: 0, outputTokens: 0, webSearchCalls: 0 };
  let verified: ProductSearchHit[] = [];

  const orphanNames: string[] = [];

  async function ingestAiResults(
    aiResults: ProductSearchHit[],
    aiWarnings: string[],
  ) {
    for (const warning of aiWarnings) {
      if (isUsefulAiWarning(warning)) warnings.push(warning);
    }

    const batch: ProductSearchHit[] = [];
    const batchNames = new Set<string>();
    const batchUrls = new Set<string>();
    for (const hit of aiResults) {
      const key = hit.name.trim().toLowerCase();
      if (!key || verifiedNames.has(key) || batchNames.has(key)) continue;
      if (!hit.sourceUrl || isNonShoppingUrl(hit.sourceUrl) || !isLikelyProductPageUrl(hit.sourceUrl)) {
        if (key.length > 3) orphanNames.push(hit.name);
        continue;
      }
      const urlKey = productUrlDedupeKey(hit.sourceUrl) ?? hit.sourceUrl;
      if (verifiedUrls.has(urlKey) || rejectedUrls.has(urlKey) || batchUrls.has(urlKey)) {
        continue;
      }
      batchNames.add(key);
      batchUrls.add(urlKey);
      batch.push({
        ...hit,
        preferredSize: clothingQuery ? hit.preferredSize || ctx.clothingSize : null,
      });
      rawHits.push(hit);
    }

    if (batch.length === 0) return;

    const enriched = await enrichAndVerifySearchHits(batch, { query: text });
    warnings.push(...enriched.warnings);

    for (const urlKey of batchUrls) {
      const kept = enriched.results.some((hit) => {
        if (!hit.sourceUrl) return false;
        return (productUrlDedupeKey(hit.sourceUrl) ?? hit.sourceUrl) === urlKey;
      });
      if (!kept) rejectedUrls.add(urlKey);
    }

    for (const hit of enriched.results) {
      verifiedNames.add(hit.name.trim().toLowerCase());
      if (hit.sourceUrl) {
        verifiedUrls.add(productUrlDedupeKey(hit.sourceUrl) ?? hit.sourceUrl);
      }
      verified.push(hit as ProductSearchHit);
      if (verified.length >= MAX_SEARCH_RESULTS) break;
    }
  }

  // Pass 0: Sovrn Commerce (best-effort; OpenAI fills gaps)
  {
    const sovrn = await searchSovrnFirstPass({
      text,
      ctx,
      clothingQuery,
      needCount: Math.min(MAX_SEARCH_RESULTS, Math.max(minResults, 8)),
    });
    warnings.push(...sovrn.warnings);
    if (sovrn.hits.length > 0) {
      await ingestAiResults(sovrn.hits, []);
    }
  }

  // Pass 1: main shopping search
  if (verified.length < minResults) {
    const needCount = Math.min(
      MAX_SEARCH_RESULTS,
      Math.max(minResults - verified.length, 8),
    );
    const result = await runShoppingPass({
      text,
      ctx,
      namedRetailer,
      excludeNames: [...verifiedNames],
      needCount,
      clothingQuery,
    });
    usage = {
      inputTokens: usage.inputTokens + result.usage.inputTokens,
      outputTokens: usage.outputTokens + result.usage.outputTokens,
      webSearchCalls: usage.webSearchCalls + result.usage.webSearchCalls,
    };
    await ingestAiResults(result.data.results ?? [], result.data.warnings ?? []);
  }

  // Pass 2: Amazon URL repair when category/search pages left us short
  if (verified.length < minResults) {
    const names = [
      ...new Set([
        ...orphanNames,
        ...rawHits.map((h) => h.name),
        text,
      ]),
    ].filter((n) => !verifiedNames.has(n.trim().toLowerCase()));

    const repair = await resolveAmazonUrlsForNames({
      query: text,
      names: names.length > 0 ? names : [text],
      needCount: Math.min(MAX_SEARCH_RESULTS, minResults - verified.length + 4),
    });
    if (repair) {
      usage = {
        inputTokens: usage.inputTokens + repair.usage.inputTokens,
        outputTokens: usage.outputTokens + repair.usage.outputTokens,
        webSearchCalls: usage.webSearchCalls + repair.usage.webSearchCalls,
      };
      await ingestAiResults(repair.data.results ?? [], repair.data.warnings ?? []);
    }
  }

  function isNamedRetailerHit(hit: ProductSearchHit): boolean {
    if (!namedRetailer) return false;
    if (hit.sourceUrl && hostMatchesDomains(hit.sourceUrl, namedRetailer.domains)) return true;
    const retailer = (hit.retailer ?? "").toLowerCase();
    return retailer.includes(namedRetailer.name.toLowerCase());
  }

  let results = verified;
  if (namedRetailer) {
    const preferred = results.filter(isNamedRetailerHit);
    const others = results.filter((hit) => !isNamedRetailerHit(hit));
    if (preferred.length > 0) results = [...preferred, ...others];
  }

  const dropWarnings = warnings.filter((w) => w.startsWith("Dropped "));
  const otherWarnings = warnings.filter((w) => !w.startsWith("Dropped "));
  const cleanedWarnings = [...otherWarnings];
  if (dropWarnings.length > 0) {
    cleanedWarnings.push(dropWarnings[dropWarnings.length - 1]!);
  }

  if (results.length === 0) {
    cleanedWarnings.push(
      `No shoppable products kept for “${text}”. Try a more specific product name.`,
    );
  }

  return {
    results,
    warnings: cleanedWarnings,
    usage,
    profile: ctx,
    rawCount: rawHits.length,
    clothingQuery,
  };
}
