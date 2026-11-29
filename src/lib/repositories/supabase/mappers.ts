import type {
  CatalogProduct,
  CategoryRecord,
  PriceHistoryRecord,
  ProductOfferRecord,
  ProfileRecord,
  RecommendationItem,
  RecommendationRun,
  WishlistItemRecord,
  WishlistRecord,
} from "@/lib/schemas/collections";

type DbRow = Record<string, unknown>;

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asStringOrNull(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function asNumberOrNull(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value))) {
    return Number(value);
  }
  return null;
}

function asBool(value: unknown, fallback = false): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.map(String) : [];
}

/** Supabase returns +00:00 offsets; Zod datetime() requires Z. */
function asIso(value: unknown, fallback = new Date(0).toISOString()): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString();
  }
  if (typeof value !== "string" || !value.trim()) return fallback;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return fallback;
  return parsed.toISOString();
}

function asIsoOrNull(value: unknown): string | null {
  if (value == null || value === "") return null;
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString();
  }
  if (typeof value !== "string") return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toISOString();
}

export function profileFromDb(row: DbRow): ProfileRecord {
  return {
    id: asString(row.id),
    displayName: asString(row.display_name),
    welcomeMessage: asString(row.welcome_message),
    profileImageUrl: asStringOrNull(row.profile_image_url),
    ageNote: asStringOrNull(row.age_note) ?? undefined,
    ageYears: asNumberOrNull(row.age_years) ?? undefined,
    genderPreference: (asString(row.gender_preference, "unspecified") as ProfileRecord["genderPreference"]),
    createdAt: asIso(row.created_at),
    updatedAt: asIso(row.updated_at),
  };
}

export function profileToDb(record: ProfileRecord): DbRow {
  return {
    id: record.id,
    display_name: record.displayName,
    welcome_message: record.welcomeMessage,
    profile_image_url: record.profileImageUrl,
    age_note: record.ageNote ?? null,
    age_years: record.ageYears ?? null,
    gender_preference: record.genderPreference,
    created_at: record.createdAt,
    updated_at: record.updatedAt,
  };
}

export function wishlistFromDb(row: DbRow): WishlistRecord {
  return {
    id: asString(row.id),
    profileId: asString(row.profile_id),
    slug: asString(row.slug),
    title: asString(row.title),
    subtitle: asStringOrNull(row.subtitle) ?? undefined,
    shareTitle: asString(row.share_title),
    currency: "USD",
    locale: asString(row.locale, "en-US"),
    defaultSort: (asString(row.default_sort, "displayOrder") as WishlistRecord["defaultSort"]),
    showDemoBadge: asBool(row.show_demo_badge, true),
    enablePublicAi: asBool(row.enable_public_ai, false),
    isPublic: asBool(row.is_public, true),
    createdAt: asIso(row.created_at),
    updatedAt: asIso(row.updated_at),
  };
}

export function wishlistToDb(record: WishlistRecord): DbRow {
  return {
    id: record.id,
    profile_id: record.profileId,
    slug: record.slug,
    title: record.title,
    subtitle: record.subtitle ?? null,
    share_title: record.shareTitle,
    currency: record.currency,
    locale: record.locale,
    default_sort: record.defaultSort,
    show_demo_badge: record.showDemoBadge,
    enable_public_ai: record.enablePublicAi,
    is_public: record.isPublic,
    created_at: record.createdAt,
    updated_at: record.updatedAt,
  };
}

export function productFromDb(row: DbRow): CatalogProduct {
  return {
    id: asString(row.id),
    name: asString(row.name),
    description: asString(row.description),
    imageUrl: asStringOrNull(row.image_url),
    category: asString(row.category) as CatalogProduct["category"],
    brand: asStringOrNull(row.brand) ?? undefined,
    modelNumber: asStringOrNull(row.model_number) ?? undefined,
    upc: asStringOrNull(row.upc) ?? undefined,
    originalPrice: asNumberOrNull(row.original_price),
    sourceUrl: asStringOrNull(row.source_url) ?? undefined,
    recommendedAgeMin: asNumberOrNull(row.recommended_age_min) ?? undefined,
    recommendedAgeMax: asNumberOrNull(row.recommended_age_max) ?? undefined,
    interests: asStringArray(row.interests),
    isDemo: asBool(row.is_demo, false),
    approved: asBool(row.approved, true),
    lastCheckedAt: asIsoOrNull(row.last_checked_at),
    createdAt: asIso(row.created_at),
    updatedAt: asIso(row.updated_at),
  };
}

export function productToDb(record: CatalogProduct): DbRow {
  return {
    id: record.id,
    name: record.name,
    description: record.description,
    image_url: record.imageUrl,
    category: record.category,
    brand: record.brand ?? null,
    model_number: record.modelNumber ?? null,
    upc: record.upc ?? null,
    original_price: record.originalPrice,
    source_url: record.sourceUrl ?? null,
    recommended_age_min: record.recommendedAgeMin ?? null,
    recommended_age_max: record.recommendedAgeMax ?? null,
    interests: record.interests,
    is_demo: record.isDemo,
    approved: record.approved,
    last_checked_at: record.lastCheckedAt,
    created_at: record.createdAt,
    updated_at: record.updatedAt,
  };
}

export function offerFromDb(row: DbRow): ProductOfferRecord {
  return {
    id: asString(row.id),
    productId: asString(row.product_id),
    retailer: asString(row.retailer),
    price: asNumberOrNull(row.price),
    shipping: asNumberOrNull(row.shipping),
    currency: "USD",
    url: asString(row.url),
    inStock: typeof row.in_stock === "boolean" ? row.in_stock : null,
    condition: (asString(row.condition, "new") as ProductOfferRecord["condition"]),
    matchConfidence: (asString(
      row.match_confidence,
      "unverified",
    ) as ProductOfferRecord["matchConfidence"]),
    notes: asStringOrNull(row.notes) ?? undefined,
    isPreferred: asBool(row.is_preferred, false),
    approved: asBool(row.approved, true),
    retrievedAt: asIso(row.retrieved_at),
    createdAt: asIso(row.created_at),
    updatedAt: asIso(row.updated_at),
  };
}

export function offerToDb(record: ProductOfferRecord): DbRow {
  return {
    id: record.id,
    product_id: record.productId,
    retailer: record.retailer,
    price: record.price,
    shipping: record.shipping,
    currency: record.currency,
    url: record.url,
    in_stock: record.inStock,
    condition: record.condition,
    match_confidence: record.matchConfidence,
    notes: record.notes ?? null,
    is_preferred: record.isPreferred,
    approved: record.approved,
    retrieved_at: record.retrievedAt,
    created_at: record.createdAt,
    updated_at: record.updatedAt,
  };
}

export function wishlistItemFromDb(row: DbRow): WishlistItemRecord {
  return {
    id: asString(row.id),
    wishlistId: asString(row.wishlist_id),
    productId: asString(row.product_id),
    priority: (asString(row.priority, "medium") as WishlistItemRecord["priority"]),
    isTopWish: asBool(row.is_top_wish, false),
    preferredColor: asStringOrNull(row.preferred_color) ?? undefined,
    preferredSize: asStringOrNull(row.preferred_size) ?? undefined,
    preferredVariation: asStringOrNull(row.preferred_variation) ?? undefined,
    displayOrder: asNumberOrNull(row.display_order) ?? 0,
    notes: asStringOrNull(row.notes) ?? undefined,
    reservedByName: asStringOrNull(row.reserved_by_name),
    reservedAt: asIsoOrNull(row.reserved_at),
    createdAt: asIso(row.created_at),
    updatedAt: asIso(row.updated_at),
  };
}

export function wishlistItemToDb(record: WishlistItemRecord): DbRow {
  return {
    id: record.id,
    wishlist_id: record.wishlistId,
    product_id: record.productId,
    priority: record.priority,
    is_top_wish: record.isTopWish,
    preferred_color: record.preferredColor ?? null,
    preferred_size: record.preferredSize ?? null,
    preferred_variation: record.preferredVariation ?? null,
    display_order: record.displayOrder,
    notes: record.notes ?? null,
    reserved_by_name: record.reservedByName ?? null,
    reserved_at: record.reservedAt ?? null,
    created_at: record.createdAt,
    updated_at: record.updatedAt,
  };
}

export function priceHistoryFromDb(row: DbRow): PriceHistoryRecord {
  return {
    id: asString(row.id),
    productId: asString(row.product_id),
    offerId: asStringOrNull(row.offer_id) ?? undefined,
    retailer: asString(row.retailer),
    price: asNumberOrNull(row.price),
    shipping: asNumberOrNull(row.shipping),
    currency: "USD",
    url: asStringOrNull(row.url) ?? undefined,
    observedAt: asIso(row.observed_at),
    source: (asString(row.source, "manual") as PriceHistoryRecord["source"]),
  };
}

export function priceHistoryToDb(record: PriceHistoryRecord): DbRow {
  return {
    id: record.id,
    product_id: record.productId,
    offer_id: record.offerId ?? null,
    retailer: record.retailer,
    price: record.price,
    shipping: record.shipping,
    currency: record.currency,
    url: record.url ?? null,
    observed_at: record.observedAt,
    source: record.source,
  };
}

export function categoryFromDb(row: DbRow): CategoryRecord {
  return {
    id: asString(row.id),
    name: asString(row.name) as CategoryRecord["name"],
    description: asStringOrNull(row.description) ?? undefined,
    createdAt: asIso(row.created_at),
    updatedAt: asIso(row.updated_at),
  };
}

export function categoryToDb(record: CategoryRecord): DbRow {
  return {
    id: record.id,
    name: record.name,
    description: record.description ?? null,
    created_at: record.createdAt,
    updated_at: record.updatedAt,
  };
}

export function recommendationItemFromPayload(
  row: DbRow,
): RecommendationItem {
  const payload =
    row.payload && typeof row.payload === "object"
      ? (row.payload as RecommendationItem)
      : ({} as RecommendationItem);
  return {
    ...payload,
    id: asString(row.id, payload.id),
    status: (asString(row.status, payload.status ?? "pending") as RecommendationItem["status"]),
    linkedProductId: asStringOrNull(row.linked_product_id) ?? payload.linkedProductId ?? null,
  };
}

export function recommendationRunFromDb(
  run: DbRow,
  items: RecommendationItem[],
): RecommendationRun {
  return {
    id: asString(run.id),
    queryHash: asString(run.query_hash),
    query: (run.query ?? {}) as RecommendationRun["query"],
    items,
    cached: asBool(run.cached, false),
    createdAt: asIso(run.created_at),
    updatedAt: asIso(run.updated_at),
  };
}

export function recommendationRunToDb(record: RecommendationRun): DbRow {
  return {
    id: record.id,
    query_hash: record.queryHash,
    query: record.query,
    cached: record.cached,
    created_at: record.createdAt,
    updated_at: record.updatedAt,
  };
}

export function recommendationItemToDb(
  runId: string,
  item: RecommendationItem,
  sortOrder: number,
): DbRow {
  return {
    id: item.id,
    run_id: runId,
    payload: item,
    status: item.status,
    linked_product_id: item.linkedProductId ?? null,
    sort_order: sortOrder,
    created_at: item.researchTimestamp,
    updated_at: item.researchTimestamp,
  };
}
