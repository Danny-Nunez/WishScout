import { z } from "zod";
import { isQualifyingNewOffer } from "@/lib/pricing/condition";

export const SCHEMA_VERSION = 1 as const;

export const PrioritySchema = z.enum(["top", "high", "medium", "low"]);
export type Priority = z.infer<typeof PrioritySchema>;

export const CategorySchema = z.enum([
  "Toys",
  "Games",
  "Books",
  "Arts & Crafts",
  "Electronics",
  "Clothing",
  "Shoes",
  "Sports & Outdoors",
  "Music",
  "Experiences",
  "Other",
]);
export type Category = z.infer<typeof CategorySchema>;

export const RetailerOfferSchema = z.object({
  id: z.string().min(1),
  retailer: z.string().min(1),
  price: z.number().nonnegative().nullable(),
  shipping: z.number().nonnegative().nullable(),
  currency: z.literal("USD").default("USD"),
  url: z.string().url(),
  inStock: z.boolean().nullable(),
  condition: z.enum(["new", "used", "refurbished", "unknown"]).default("new"),
  matchConfidence: z.enum(["high", "medium", "low", "unverified"]).default("unverified"),
  notes: z.string().nullable().optional(),
  retrievedAt: z.string().datetime(),
  isPreferred: z.boolean().default(false),
});
export type RetailerOffer = z.infer<typeof RetailerOfferSchema>;

export const ProductSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(200),
  description: z.string().max(1000).default(""),
  imageUrl: z.string().nullable(),
  category: CategorySchema,
  priority: PrioritySchema.default("medium"),
  isTopWish: z.boolean().default(false),
  preferredColor: z.string().nullable().optional(),
  preferredSize: z.string().nullable().optional(),
  preferredVariation: z.string().nullable().optional(),
  brand: z.string().nullable().optional(),
  modelNumber: z.string().nullable().optional(),
  upc: z.string().nullable().optional(),
  originalPrice: z.number().nonnegative().nullable(),
  displayOrder: z.number().int().nonnegative().default(0),
  sourceUrl: z.string().url().nullable().optional(),
  offers: z.array(RetailerOfferSchema).default([]),
  lastCheckedAt: z.string().datetime().nullable(),
  isDemo: z.boolean().default(false),
  /** Soft gift reservation — public visitors can claim with their name */
  reservedByName: z.string().min(1).max(80).nullable().default(null),
  reservedAt: z.string().datetime().nullable().default(null),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type Product = z.infer<typeof ProductSchema>;

export const ProfileSchema = z.object({
  name: z.string().min(1).max(80),
  welcomeMessage: z.string().max(500),
  profileImageUrl: z.string().nullable(),
  ageNote: z.string().max(80).nullable().optional(),
});
export type Profile = z.infer<typeof ProfileSchema>;

export const DisplaySettingsSchema = z.object({
  defaultSort: z
    .enum(["priority", "price-asc", "price-desc", "name", "displayOrder"])
    .default("displayOrder"),
  showDemoBadge: z.boolean().default(true),
  enablePublicAi: z.boolean().default(false),
});
export type DisplaySettings = z.infer<typeof DisplaySettingsSchema>;

export const WishlistConfigSchema = z.object({
  title: z.string().min(1),
  subtitle: z.string().nullable().optional(),
  shareTitle: z.string().min(1),
  currency: z.literal("USD").default("USD"),
  locale: z.string().default("en-US"),
});
export type WishlistConfig = z.infer<typeof WishlistConfigSchema>;

export const WishlistDocumentSchema = z.object({
  schemaVersion: z.literal(SCHEMA_VERSION),
  config: WishlistConfigSchema,
  profile: ProfileSchema,
  display: DisplaySettingsSchema,
  products: z.array(ProductSchema),
  lastUpdatedAt: z.string().datetime(),
});
export type WishlistDocument = z.infer<typeof WishlistDocumentSchema>;

/** AI extraction draft — reviewed before save */
export const AiProductDraftSchema = z.object({
  name: z.string().nullable(),
  description: z.string().nullable(),
  brand: z.string().nullable(),
  modelNumber: z.string().nullable(),
  upc: z.string().nullable(),
  category: CategorySchema.nullable(),
  preferredColor: z.string().nullable(),
  preferredSize: z.string().nullable(),
  preferredVariation: z.string().nullable(),
  originalPrice: z.number().nonnegative().nullable(),
  imageUrl: z.string().nullable(),
  sourceUrl: z.string().nullable(),
  offers: z
    .array(
      z.object({
        retailer: z.string(),
        price: z.number().nonnegative().nullable(),
        shipping: z.number().nonnegative().nullable(),
        url: z.string().nullable(),
        inStock: z.boolean().nullable(),
        condition: z.enum(["new", "used", "refurbished", "unknown"]).default("new"),
        matchConfidence: z.enum(["high", "medium", "low", "unverified"]).default("unverified"),
        notes: z.string().nullable().optional(),
      }),
    )
    .default([]),
  warnings: z.array(z.string()).default([]),
  variantMismatchRisk: z.boolean().default(false),
});
export type AiProductDraft = z.infer<typeof AiProductDraftSchema>;

export const ManualProductInputSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().max(1000).optional().default(""),
  imageUrl: z.string().nullable().optional(),
  category: CategorySchema,
  priority: PrioritySchema.optional().default("medium"),
  isTopWish: z.boolean().optional().default(false),
  preferredColor: z.string().nullable().optional(),
  preferredSize: z.string().nullable().optional(),
  preferredVariation: z.string().nullable().optional(),
  brand: z.string().nullable().optional(),
  modelNumber: z.string().nullable().optional(),
  upc: z.string().nullable().optional(),
  originalPrice: z.number().nonnegative().nullable().optional(),
  sourceUrl: z.string().url().nullable().optional(),
  displayOrder: z.number().int().nonnegative().optional(),
});
export type ManualProductInput = z.infer<typeof ManualProductInputSchema>;

export function lowestOfferPrice(product: Product): number | null {
  const prices = product.offers
    .filter((o) => o.price != null && isQualifyingNewOffer(o))
    .map((o) => (o.price ?? 0) + (o.shipping ?? 0));
  if (prices.length === 0) return null;
  return Math.min(...prices);
}

export function potentialSavings(product: Product): number | null {
  const low = lowestOfferPrice(product);
  if (product.originalPrice == null || low == null) return null;
  const savings = product.originalPrice - low;
  return savings > 0 ? Math.round(savings * 100) / 100 : null;
}

export function preferredOffer(product: Product): RetailerOffer | null {
  const eligible = product.offers.filter(isQualifyingNewOffer);
  const preferred = eligible.find((o) => o.isPreferred);
  if (preferred) return preferred;
  const sorted = [...eligible]
    .filter((o) => o.price != null)
    .sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  return sorted[0] ?? null;
}
