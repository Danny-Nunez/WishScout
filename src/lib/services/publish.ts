import path from "node:path";
import { mkdir } from "node:fs/promises";
import { getRepositories } from "@/lib/repositories";
import {
  WishlistDocumentSchema,
  type Product,
  type RetailerOffer,
  type WishlistDocument,
} from "@/lib/schemas/wishlist";
import { atomicWriteFile } from "@/lib/storage/atomic-write";
import { nowIso } from "@/lib/schemas/collections";

const PUBLIC_WISHLIST_PATH = path.join(
  process.cwd(),
  "public",
  "data",
  "wishlist.json",
);
const LEGACY_WISHLIST_PATH = path.join(process.cwd(), "data", "wishlist.json");

/**
 * Build a sanitized public wishlist snapshot compatible with WishlistPage.
 * Excludes recommendations, settings, AI usage, and internal admin fields.
 */
export async function buildPublicWishlistDocument(
  wishlistId: string,
): Promise<WishlistDocument> {
  const repos = getRepositories();
  const wishlist = await repos.wishlists.getById(wishlistId);
  if (!wishlist) {
    throw new Error(`Wishlist not found: ${wishlistId}`);
  }
  if (!wishlist.isPublic) {
    throw new Error("Wishlist is not marked public");
  }

  const profile = await repos.profiles.getById(wishlist.profileId);
  if (!profile) {
    throw new Error(`Profile not found for wishlist ${wishlistId}`);
  }

  const items = (await repos.wishlistItems.list())
    .filter((item) => item.wishlistId === wishlistId)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const products = await repos.products.list();
  const productMap = new Map(products.map((p) => [p.id, p]));
  const offers = await repos.productOffers.list();

  const publicProducts: Product[] = [];

  for (const item of items) {
    const product = productMap.get(item.productId);
    if (!product || !product.approved) continue;

    const productOffers: RetailerOffer[] = offers
      .filter((o) => o.productId === product.id && o.approved)
      .map((o) => ({
        id: o.id,
        retailer: o.retailer,
        price: o.price,
        shipping: o.shipping,
        currency: "USD" as const,
        url: o.url,
        inStock: o.inStock,
        condition: o.condition,
        matchConfidence: o.matchConfidence,
        notes: o.notes ?? null,
        retrievedAt: o.retrievedAt,
        isPreferred: o.isPreferred,
      }));

    publicProducts.push({
      id: product.id,
      name: product.name,
      description: product.description,
      imageUrl: product.imageUrl,
      category: product.category,
      priority: item.priority,
      isTopWish: item.isTopWish,
      preferredColor: item.preferredColor ?? null,
      preferredSize: item.preferredSize ?? null,
      preferredVariation: item.preferredVariation ?? null,
      brand: product.brand ?? null,
      modelNumber: product.modelNumber ?? null,
      upc: product.upc ?? null,
      originalPrice: product.originalPrice,
      displayOrder: item.displayOrder,
      sourceUrl: product.sourceUrl ?? null,
      offers: productOffers,
      lastCheckedAt: product.lastCheckedAt,
      isDemo: product.isDemo,
      reservedByName: item.reservedByName ?? null,
      reservedAt: item.reservedAt ?? null,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    });
  }

  return WishlistDocumentSchema.parse({
    schemaVersion: 1,
    config: {
      title: wishlist.title,
      subtitle: wishlist.subtitle ?? null,
      shareTitle: wishlist.shareTitle,
      currency: "USD",
      locale: wishlist.locale,
    },
    profile: {
      name: profile.displayName,
      welcomeMessage: profile.welcomeMessage,
      profileImageUrl: profile.profileImageUrl,
      ageNote: profile.ageNote ?? null,
    },
    display: {
      defaultSort: wishlist.defaultSort,
      showDemoBadge: wishlist.showDemoBadge,
      enablePublicAi: false,
    },
    products: publicProducts,
    lastUpdatedAt: nowIso(),
  });
}

export async function publishWishlistSnapshot(wishlistId: string): Promise<WishlistDocument> {
  const doc = await buildPublicWishlistDocument(wishlistId);
  const payload = `${JSON.stringify(doc, null, 2)}\n`;
  await mkdir(path.dirname(PUBLIC_WISHLIST_PATH), { recursive: true });
  await atomicWriteFile(PUBLIC_WISHLIST_PATH, payload);
  // Keep legacy path in sync for older readers / migration tooling
  await atomicWriteFile(LEGACY_WISHLIST_PATH, payload);
  return doc;
}

export async function publishPrimaryWishlist(): Promise<WishlistDocument | null> {
  const wishlists = await getRepositories().wishlists.list();
  const primary =
    wishlists.find((w) => w.slug === "juliet-christmas") ?? wishlists[0] ?? null;
  if (!primary) return null;
  return publishWishlistSnapshot(primary.id);
}
