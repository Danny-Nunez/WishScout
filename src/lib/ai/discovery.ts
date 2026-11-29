import { createHash } from "node:crypto";
import { z } from "zod";
import { runStructuredAi } from "@/lib/ai/client";
import { resolveRecommendationImages } from "@/lib/ai/resolve-recommendation-images";
import { getRepositories } from "@/lib/repositories";
import { discoverRetailerCategoryProducts } from "@/lib/services/retailer-category-discovery";
import { CategorySchema } from "@/lib/schemas/wishlist";
import {
  DISCOVERY_BATCH_SIZE,
  DISCOVERY_INITIAL_SIZE,
  DISCOVERY_PAGE_SIZE,
  DiscoveryQuerySchema,
  newId,
  nowIso,
  RecommendationItemSchema,
  type DiscoveryQuery,
  type RecommendationItem,
  type RecommendationRun,
} from "@/lib/schemas/collections";

const AiDiscoveryResponseSchema = z.object({
  items: z.array(
    z.object({
      name: z.string(),
      brand: z.string().nullable(),
      model: z.string().nullable(),
      description: z.string().nullable(),
      imageUrl: z.string().nullable(),
      category: CategorySchema.nullable(),
      recommendedAgeMin: z.number().int().nonnegative().nullable(),
      recommendedAgeMax: z.number().int().nonnegative().nullable(),
      interests: z.array(z.string()),
      advertisedPrice: z.number().nonnegative().nullable(),
      retailer: z.string().nullable(),
      productUrl: z.string().nullable(),
      sourceUrls: z.array(z.string()),
      recommendationReason: z.string(),
      popularityEvidence: z
        .object({
          type: z.enum(["bestseller", "gift_guide", "trending", "review_volume", "other"]),
          summary: z.string(),
          sourceUrl: z.string().nullable(),
          verified: z.boolean(),
        })
        .nullable(),
      suggestionKind: z.enum(["evidence_backed", "ai_suggestion"]),
    }),
  ),
});

export function hashDiscoveryQuery(query: DiscoveryQuery): string {
  const normalized = {
    ageMin: query.ageMin,
    ageMax: query.ageMax,
    genderPreference: query.genderPreference,
    country: query.country,
    occasion: query.occasion,
    minBudget: query.minBudget,
    maxBudget: query.maxBudget,
    shoeSize: query.shoeSize?.trim().toLowerCase() || null,
    clothingSize: query.clothingSize?.trim().toLowerCase() || null,
    interests: [...query.interests].map((i) => i.trim().toLowerCase()).sort(),
    categories: [...query.categories].sort(),
    retailerCategoryUrl: query.retailerCategoryUrl?.trim().toLowerCase() || null,
    preferredRetailers: [...query.preferredRetailers]
      .map((r) => r.trim().toLowerCase())
      .sort(),
  };
  return createHash("sha256").update(JSON.stringify(normalized)).digest("hex");
}

function sanitizeUrlList(urls: string[]): string[] {
  const out: string[] = [];
  for (const raw of urls) {
    try {
      const u = new URL(raw);
      if (u.protocol === "http:" || u.protocol === "https:") out.push(u.toString());
    } catch {
      // drop invalid
    }
  }
  return out;
}

function normalizeName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, " ");
}

function toRecommendationItems(
  rawItems: z.infer<typeof AiDiscoveryResponseSchema>["items"],
  excludeNames: Set<string>,
  pageSize: number,
): RecommendationItem[] {
  const stamp = nowIso();
  const items: RecommendationItem[] = [];

  for (const item of rawItems) {
    if (items.length >= pageSize) break;
    const key = normalizeName(item.name);
    if (!key || excludeNames.has(key)) continue;

    const sourceUrls = sanitizeUrlList(item.sourceUrls);
    const productUrl = item.productUrl && sanitizeUrlList([item.productUrl])[0]
      ? sanitizeUrlList([item.productUrl])[0]
      : null;
    const evidenceUrl =
      item.popularityEvidence?.sourceUrl &&
      sanitizeUrlList([item.popularityEvidence.sourceUrl])[0]
        ? sanitizeUrlList([item.popularityEvidence.sourceUrl])[0]
        : null;
    const imageUrl =
      item.imageUrl &&
      item.imageUrl.trim() &&
      item.imageUrl.trim().toLowerCase() !== "null" &&
      sanitizeUrlList([item.imageUrl])[0]
        ? sanitizeUrlList([item.imageUrl])[0]
        : null;

    items.push(
      RecommendationItemSchema.parse({
        id: newId(),
        name: item.name,
        brand: item.brand,
        model: item.model,
        description: item.description,
        imageUrl,
        category: item.category,
        recommendedAgeMin: item.recommendedAgeMin,
        recommendedAgeMax: item.recommendedAgeMax,
        interests: item.interests,
        advertisedPrice: item.advertisedPrice,
        retailer: item.retailer,
        productUrl,
        sourceUrls,
        recommendationReason: item.recommendationReason,
        researchTimestamp: stamp,
        popularityEvidence: item.popularityEvidence
          ? {
              ...item.popularityEvidence,
              sourceUrl: evidenceUrl,
              verified: Boolean(evidenceUrl && item.popularityEvidence.verified),
            }
          : null,
        suggestionKind:
          item.suggestionKind === "evidence_backed" && evidenceUrl
            ? "evidence_backed"
            : "ai_suggestion",
        status: "pending",
        linkedProductId: null,
      }),
    );
    excludeNames.add(key);
  }

  return items;
}

async function researchPage(params: {
  query: DiscoveryQuery;
  pageSize: number;
  excludeNames: string[];
}): Promise<RecommendationItem[]> {
  const { query, pageSize, excludeNames } = params;
  if (query.retailerCategoryUrl) {
    return discoverRetailerCategoryProducts({
      query,
      pageSize,
      excludeNames,
    });
  }
  const categoryHint =
    query.categories.length > 0
      ? query.categories.join(", ")
      : CategorySchema.options.join(", ");

  const excludeBlock =
    excludeNames.length > 0
      ? `\nDo NOT repeat any of these already shown gifts:\n- ${excludeNames.slice(0, 80).join("\n- ")}`
      : "";

  const result = await runStructuredAi({
    operation: "gift-discovery",
    schema: AiDiscoveryResponseSchema,
    schemaName: "gift_discovery",
    useWebSearch: true,
    maxWebSearches: 4,
    maxOutputTokens: 8000,
    estimatedInputTokens: 1800 + Math.min(excludeNames.length, 40) * 8,
    instructions: `You are a careful gift researcher for WishScouts.
Find up to ${pageSize} NEW gift ideas for shopping in ${query.country} using web search.
Keep each description and recommendationReason under 120 characters.
Keep popularityEvidence.summary under 100 characters.
Never invent prices, popularity metrics, product URLs, or image URLs. Use null when unverified.
For every product, copy a real https product page URL and a real https product image URL from search results when available.
imageUrl must be the product photo CDN/link from search — never invent Amazon media paths.
Use empty arrays for interests/sourceUrls when unknown (do not pad with filler).
Distinguish evidence_backed (has a real https source URL for popularity/bestseller/gift guide) from ai_suggestion.
Prefer direct product pages on Amazon, Target, Walmart, Best Buy, or LEGO — not Instacart, Google Shopping, or search-result pages.
When shoe size is provided, prefer in-stock / popular shoes available in that US kids size.
When clothing size is provided, prefer clothing/apparel available in that size.
Categories must be one of: ${CategorySchema.options.join(", ")}.
Always prefer products that are different from any excluded names.
Return compact JSON — short strings only so the full list fits.`,
    input: [
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: `Use web search to find gift recommendations.

Age range: ${query.ageMin}-${query.ageMax}
Gender preference: ${query.genderPreference}
Interests: ${query.interests.join(", ") || "general kids gifts"}
Occasion: ${query.occasion}
Budget USD: ${query.minBudget ?? 0} - ${query.maxBudget ?? "no max"}
Shoe size (US kids): ${query.shoeSize || "not specified"}
Clothing size: ${query.clothingSize || "not specified"}
Preferred retailers: ${query.preferredRetailers.join(", ") || "Amazon, Target, Walmart, Best Buy, LEGO"}
Categories focus: ${categoryHint}
Count: ${pageSize}
${excludeBlock}

When interests or categories include shoes/clothing, prioritize hot/trending items that match the given sizes.
For each product return:
- a direct retailer product page URL (target.com/p/..., walmart.com/ip/..., amazon.com/dp/..., lego.com/...)
- the product image CDN URL from that listing when available
Skip aggregator/search pages.`,
          },
        ],
      },
    ],
  });

  const items = toRecommendationItems(
    result.data.items,
    new Set(excludeNames.map(normalizeName)),
    pageSize,
  );
  return resolveRecommendationImages(items);
}

export async function findCachedDiscovery(
  query: DiscoveryQuery,
): Promise<RecommendationRun | null> {
  const hash = hashDiscoveryQuery(DiscoveryQuerySchema.parse(query));
  const runs = await getRepositories().recommendations.list();
  const hit = runs
    .filter((run) => run.queryHash === hash)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];
  return hit ?? null;
}

async function researchUntil(params: {
  query: DiscoveryQuery;
  targetCount: number;
  excludeNames?: string[];
  maxRounds?: number;
}): Promise<RecommendationItem[]> {
  const items: RecommendationItem[] = [];
  const exclude = [...(params.excludeNames ?? [])];
  const maxRounds = params.maxRounds ?? 4;

  for (let round = 0; round < maxRounds && items.length < params.targetCount; round += 1) {
    const remaining = params.targetCount - items.length;
    const batchSize = Math.min(DISCOVERY_BATCH_SIZE, Math.max(remaining, 4));
    const fresh = await researchPage({
      query: params.query,
      pageSize: batchSize,
      excludeNames: exclude,
    });
    if (fresh.length === 0) break;
    items.push(...fresh);
    exclude.push(...fresh.map((item) => item.name));
  }

  return items;
}

export async function generateGiftRecommendations(
  rawQuery: DiscoveryQuery,
  options?: { forceRefresh?: boolean },
): Promise<RecommendationRun> {
  const targetCount = Math.max(
    rawQuery.count || DISCOVERY_INITIAL_SIZE,
    DISCOVERY_INITIAL_SIZE,
  );
  const query = DiscoveryQuerySchema.parse({
    ...rawQuery,
    count: targetCount,
  });
  const queryHash = hashDiscoveryQuery(query);

  if (!options?.forceRefresh) {
    const cached = await findCachedDiscovery(query);
    if (cached) {
      if (cached.items.length >= DISCOVERY_INITIAL_SIZE) {
        return { ...cached, cached: true };
      }
      // Cached run was from the old smaller page size — top it up.
      const extra = await researchUntil({
        query,
        targetCount: DISCOVERY_INITIAL_SIZE - cached.items.length,
        excludeNames: cached.items.map((item) => item.name),
      });
      if (extra.length === 0) return { ...cached, cached: true };
      const topped = {
        ...cached,
        items: [...cached.items, ...extra],
        cached: false,
        updatedAt: nowIso(),
      };
      await getRepositories().recommendations.upsert(topped);
      return topped;
    }
  }

  const items = await researchUntil({
    query,
    targetCount,
  });

  const stamp = nowIso();
  const run: RecommendationRun = {
    id: newId(),
    queryHash,
    query,
    items,
    cached: false,
    createdAt: stamp,
    updatedAt: stamp,
  };

  await getRepositories().recommendations.upsert(run);
  return run;
}

/**
 * Append another page of recommendations to an existing run.
 * No hard feed limit — continues until budget or empty page.
 */
export async function loadMoreGiftRecommendations(params: {
  runId: string;
  pageSize?: number;
}): Promise<{ run: RecommendationRun; added: number }> {
  const repos = getRepositories();
  const run = await repos.recommendations.getById(params.runId);
  if (!run) throw new Error("Recommendation run not found");

  const pageSize = params.pageSize ?? DISCOVERY_PAGE_SIZE;
  const fresh = await researchUntil({
    query: run.query,
    targetCount: pageSize,
    excludeNames: run.items.map((item) => item.name),
    maxRounds: 3,
  });

  const next: RecommendationRun = {
    ...run,
    items: [...run.items, ...fresh],
    cached: false,
    updatedAt: nowIso(),
  };
  await repos.recommendations.upsert(next);
  return { run: next, added: fresh.length };
}
