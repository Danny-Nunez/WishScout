import { z } from "zod";
import { CategorySchema, PrioritySchema } from "@/lib/schemas/wishlist";

export const COLLECTIONS_SCHEMA_VERSION = 1 as const;

export const UuidSchema = z.string().uuid();

export function newId(): string {
  return crypto.randomUUID();
}

export function nowIso(): string {
  return new Date().toISOString();
}

const CollectionMeta = {
  schemaVersion: z.literal(COLLECTIONS_SCHEMA_VERSION),
  updatedAt: z.string().datetime(),
};

export const ProfileRecordSchema = z.object({
  id: UuidSchema,
  displayName: z.string().min(1).max(80),
  welcomeMessage: z.string().max(500).default(""),
  profileImageUrl: z.string().nullable().default(null),
  ageNote: z.string().max(80).nullable().optional(),
  ageYears: z.number().int().positive().nullable().optional(),
  genderPreference: z.enum(["girl", "boy", "unisex", "unspecified"]).default("unspecified"),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type ProfileRecord = z.infer<typeof ProfileRecordSchema>;

export const WishlistRecordSchema = z.object({
  id: UuidSchema,
  profileId: UuidSchema,
  slug: z.string().min(1).max(80),
  title: z.string().min(1),
  subtitle: z.string().nullable().optional(),
  shareTitle: z.string().min(1),
  currency: z.literal("USD").default("USD"),
  locale: z.string().default("en-US"),
  defaultSort: z
    .enum(["priority", "price-asc", "price-desc", "name", "displayOrder"])
    .default("displayOrder"),
  showDemoBadge: z.boolean().default(true),
  enablePublicAi: z.boolean().default(false),
  isPublic: z.boolean().default(true),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type WishlistRecord = z.infer<typeof WishlistRecordSchema>;

export const CatalogProductSchema = z.object({
  id: UuidSchema,
  name: z.string().min(1).max(200),
  description: z.string().max(2000).default(""),
  imageUrl: z.string().nullable().default(null),
  category: CategorySchema,
  brand: z.string().nullable().optional(),
  modelNumber: z.string().nullable().optional(),
  upc: z.string().nullable().optional(),
  originalPrice: z.number().nonnegative().nullable().default(null),
  sourceUrl: z.string().url().nullable().optional(),
  recommendedAgeMin: z.number().int().nonnegative().nullable().optional(),
  recommendedAgeMax: z.number().int().nonnegative().nullable().optional(),
  interests: z.array(z.string()).default([]),
  isDemo: z.boolean().default(false),
  approved: z.boolean().default(true),
  lastCheckedAt: z.string().datetime().nullable().default(null),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type CatalogProduct = z.infer<typeof CatalogProductSchema>;

export const ProductOfferRecordSchema = z.object({
  id: UuidSchema,
  productId: UuidSchema,
  retailer: z.string().min(1),
  price: z.number().nonnegative().nullable(),
  shipping: z.number().nonnegative().nullable().default(null),
  currency: z.literal("USD").default("USD"),
  url: z.string().url(),
  inStock: z.boolean().nullable().default(null),
  condition: z.enum(["new", "used", "refurbished", "unknown"]).default("new"),
  matchConfidence: z.enum(["high", "medium", "low", "unverified"]).default("unverified"),
  notes: z.string().nullable().optional(),
  isPreferred: z.boolean().default(false),
  approved: z.boolean().default(true),
  retrievedAt: z.string().datetime(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type ProductOfferRecord = z.infer<typeof ProductOfferRecordSchema>;

export const WishlistItemRecordSchema = z.object({
  id: UuidSchema,
  wishlistId: UuidSchema,
  productId: UuidSchema,
  priority: PrioritySchema.default("medium"),
  isTopWish: z.boolean().default(false),
  preferredColor: z.string().nullable().optional(),
  preferredSize: z.string().nullable().optional(),
  preferredVariation: z.string().nullable().optional(),
  displayOrder: z.number().int().nonnegative().default(0),
  notes: z.string().nullable().optional(),
  reservedByName: z.string().min(1).max(80).nullable().default(null),
  reservedAt: z.string().datetime().nullable().default(null),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type WishlistItemRecord = z.infer<typeof WishlistItemRecordSchema>;

export const PriceHistoryRecordSchema = z.object({
  id: UuidSchema,
  productId: UuidSchema,
  offerId: UuidSchema.nullable().optional(),
  retailer: z.string().min(1),
  price: z.number().nonnegative().nullable(),
  shipping: z.number().nonnegative().nullable().default(null),
  currency: z.literal("USD").default("USD"),
  url: z.string().url().nullable().optional(),
  observedAt: z.string().datetime(),
  source: z
    .enum(["manual", "ai-refresh", "discovery", "import", "live-ping"])
    .default("manual"),
});
export type PriceHistoryRecord = z.infer<typeof PriceHistoryRecordSchema>;

export const PopularityEvidenceSchema = z.object({
  type: z.enum(["bestseller", "gift_guide", "trending", "review_volume", "other"]),
  summary: z.string(),
  sourceUrl: z.string().url().nullable(),
  verified: z.boolean().default(false),
});

export const RecommendationItemSchema = z.object({
  id: UuidSchema,
  name: z.string().min(1),
  brand: z.string().nullable(),
  model: z.string().nullable(),
  description: z.string().nullable(),
  imageUrl: z.string().nullable(),
  category: CategorySchema.nullable(),
  recommendedAgeMin: z.number().int().nonnegative().nullable(),
  recommendedAgeMax: z.number().int().nonnegative().nullable(),
  interests: z.array(z.string()).default([]),
  advertisedPrice: z.number().nonnegative().nullable(),
  retailer: z.string().nullable(),
  productUrl: z.string().url().nullable(),
  sourceUrls: z.array(z.string().url()).default([]),
  recommendationReason: z.string(),
  researchTimestamp: z.string().datetime(),
  popularityEvidence: PopularityEvidenceSchema.nullable(),
  suggestionKind: z.enum(["evidence_backed", "ai_suggestion"]),
  status: z.enum(["pending", "approved", "rejected", "added"]).default("pending"),
  linkedProductId: UuidSchema.nullable().optional(),
});
export type RecommendationItem = z.infer<typeof RecommendationItemSchema>;

export const DiscoveryQuerySchema = z.object({
  ageMin: z.number().int().nonnegative(),
  ageMax: z.number().int().nonnegative(),
  genderPreference: z.enum(["girl", "boy", "unisex", "unspecified"]).default("unspecified"),
  interests: z.array(z.string()).default([]),
  country: z.string().default("US"),
  occasion: z.string().default("Christmas"),
  minBudget: z.number().nonnegative().nullable().default(null),
  maxBudget: z.number().nonnegative().nullable().default(null),
  /** US kids shoe size, e.g. "1Y", "2", "13C" — used when searching shoes */
  shoeSize: z.string().trim().max(20).nullable().default(null),
  /** Clothing size, e.g. "7/8", "S", "M", "10" — used when searching clothes */
  clothingSize: z.string().trim().max(20).nullable().default(null),
  categories: z.array(CategorySchema).default([]),
  preferredRetailers: z.array(z.string()).default([]),
  retailerCategoryUrl: z.string().url().nullable().default(null),
  /** Target page size for generate/load-more — feed itself has no hard cap */
  count: z.number().int().min(1).max(40).default(20),
});
export type DiscoveryQuery = z.infer<typeof DiscoveryQuerySchema>;

/** First generate should return at least this many products */
export const DISCOVERY_INITIAL_SIZE = 20;
/** Each scroll/prefetch page */
export const DISCOVERY_PAGE_SIZE = 12;
/** Items requested per OpenAI research call (batched toward initial/page size) */
export const DISCOVERY_BATCH_SIZE = 6;

export const RecommendationRunSchema = z.object({
  id: UuidSchema,
  queryHash: z.string().min(1),
  query: DiscoveryQuerySchema,
  items: z.array(RecommendationItemSchema).default([]),
  cached: z.boolean().default(false),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type RecommendationRun = z.infer<typeof RecommendationRunSchema>;

export const CategoryRecordSchema = z.object({
  id: UuidSchema,
  name: CategorySchema,
  description: z.string().nullable().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type CategoryRecord = z.infer<typeof CategoryRecordSchema>;

export const ProfilesCollectionSchema = z.object({
  ...CollectionMeta,
  items: z.array(ProfileRecordSchema),
});
export type ProfilesCollection = z.infer<typeof ProfilesCollectionSchema>;

export const WishlistsCollectionSchema = z.object({
  ...CollectionMeta,
  items: z.array(WishlistRecordSchema),
});
export type WishlistsCollection = z.infer<typeof WishlistsCollectionSchema>;

export const WishlistItemsCollectionSchema = z.object({
  ...CollectionMeta,
  items: z.array(WishlistItemRecordSchema),
});
export type WishlistItemsCollection = z.infer<typeof WishlistItemsCollectionSchema>;

export const ProductsCollectionSchema = z.object({
  ...CollectionMeta,
  items: z.array(CatalogProductSchema),
});
export type ProductsCollection = z.infer<typeof ProductsCollectionSchema>;

export const ProductOffersCollectionSchema = z.object({
  ...CollectionMeta,
  items: z.array(ProductOfferRecordSchema),
});
export type ProductOffersCollection = z.infer<typeof ProductOffersCollectionSchema>;

export const PriceHistoryCollectionSchema = z.object({
  ...CollectionMeta,
  items: z.array(PriceHistoryRecordSchema),
});
export type PriceHistoryCollection = z.infer<typeof PriceHistoryCollectionSchema>;

export const RecommendationsCollectionSchema = z.object({
  ...CollectionMeta,
  items: z.array(RecommendationRunSchema),
});
export type RecommendationsCollection = z.infer<typeof RecommendationsCollectionSchema>;

export const CategoriesCollectionSchema = z.object({
  ...CollectionMeta,
  items: z.array(CategoryRecordSchema),
});
export type CategoriesCollection = z.infer<typeof CategoriesCollectionSchema>;
