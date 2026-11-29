import path from "node:path";

export function getCollectionsDir(): string {
  return (
    process.env.WISHSOUTS_COLLECTIONS_DIR ||
    path.join(process.cwd(), "data", "collections")
  );
}

/** @deprecated use getCollectionsDir() for test-safe path resolution */
export const COLLECTIONS_DIR = path.join(process.cwd(), "data", "collections");

export const COLLECTION_FILES = {
  profiles: "profiles.json",
  wishlists: "wishlists.json",
  wishlistItems: "wishlist-items.json",
  products: "products.json",
  productOffers: "product-offers.json",
  priceHistory: "price-history.json",
  recommendations: "recommendations.json",
  categories: "categories.json",
} as const;

export type CollectionName = keyof typeof COLLECTION_FILES;

export function collectionPath(name: CollectionName): string {
  return path.join(getCollectionsDir(), COLLECTION_FILES[name]);
}
