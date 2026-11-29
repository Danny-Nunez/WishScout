/**
 * One-time import: local JSON collections → Supabase.
 *
 * Prerequisites:
 * 1. Run supabase/migrations/20261128000000_init.sql in the Supabase SQL editor
 * 2. Set in .env:
 *    SUPABASE_URL=...
 *    SUPABASE_SECRET_KEY=...
 *    SUPABASE_PUBLISHABLE_KEY=...
 *    SUPABASE_JWKS_URL=...
 *
 * Usage:
 *   npx tsx scripts/migrate-json-to-supabase.ts
 */
import { config } from "dotenv";
config({ path: ".env" });

process.env.STORAGE_PROVIDER = "json";

import { createJsonRepository } from "../src/lib/repositories/json-repository";
import { createSupabaseRepositories } from "../src/lib/repositories/supabase";
import {
  CategoriesCollectionSchema,
  PriceHistoryCollectionSchema,
  ProductOffersCollectionSchema,
  ProductsCollectionSchema,
  ProfilesCollectionSchema,
  RecommendationsCollectionSchema,
  WishlistItemsCollectionSchema,
  WishlistsCollectionSchema,
} from "../src/lib/schemas/collections";
import { resetSupabaseClientsForTests } from "../src/lib/supabase/client";

async function copyCollection<T extends { id: string }>(
  label: string,
  list: () => Promise<T[]>,
  replaceAll: (records: T[]) => Promise<T[]>,
) {
  const items = await list();
  console.log(`→ ${label}: ${items.length} records`);
  await replaceAll(items);
  console.log(`  ✓ imported ${items.length}`);
}

async function main() {
  if (!process.env.SUPABASE_URL) {
    throw new Error("Missing SUPABASE_URL");
  }
  if (!process.env.SUPABASE_SECRET_KEY) {
    throw new Error("Missing SUPABASE_SECRET_KEY");
  }

  resetSupabaseClientsForTests();
  const json = {
    profiles: createJsonRepository({ name: "profiles", schema: ProfilesCollectionSchema }),
    wishlists: createJsonRepository({ name: "wishlists", schema: WishlistsCollectionSchema }),
    wishlistItems: createJsonRepository({
      name: "wishlistItems",
      schema: WishlistItemsCollectionSchema,
    }),
    products: createJsonRepository({ name: "products", schema: ProductsCollectionSchema }),
    productOffers: createJsonRepository({
      name: "productOffers",
      schema: ProductOffersCollectionSchema,
    }),
    priceHistory: createJsonRepository({
      name: "priceHistory",
      schema: PriceHistoryCollectionSchema,
    }),
    recommendations: createJsonRepository({
      name: "recommendations",
      schema: RecommendationsCollectionSchema,
    }),
    categories: createJsonRepository({
      name: "categories",
      schema: CategoriesCollectionSchema,
    }),
  };
  const supabase = createSupabaseRepositories();

  // Clear dependents first so replaceAll wipes don't hit FK violations on re-run
  console.log("Clearing existing Supabase rows (child → parent)…");
  await supabase.recommendations.replaceAll([]);
  await supabase.priceHistory.replaceAll([]);
  await supabase.wishlistItems.replaceAll([]);
  await supabase.productOffers.replaceAll([]);
  await supabase.wishlists.replaceAll([]);
  await supabase.products.replaceAll([]);
  await supabase.categories.replaceAll([]);
  await supabase.profiles.replaceAll([]);

  // Insert parents first
  await copyCollection("profiles", () => json.profiles.list(), (r) => supabase.profiles.replaceAll(r));
  await copyCollection("categories", () => json.categories.list(), (r) =>
    supabase.categories.replaceAll(r),
  );
  await copyCollection("products", () => json.products.list(), (r) => supabase.products.replaceAll(r));
  await copyCollection("wishlists", () => json.wishlists.list(), (r) =>
    supabase.wishlists.replaceAll(r),
  );
  await copyCollection("productOffers", () => json.productOffers.list(), (r) =>
    supabase.productOffers.replaceAll(r),
  );
  await copyCollection("wishlistItems", () => json.wishlistItems.list(), (r) =>
    supabase.wishlistItems.replaceAll(r),
  );
  await copyCollection("priceHistory", () => json.priceHistory.list(), (r) =>
    supabase.priceHistory.replaceAll(r),
  );
  await copyCollection("recommendations", () => json.recommendations.list(), (r) =>
    supabase.recommendations.replaceAll(r),
  );

  console.log("\nDone. Set STORAGE_PROVIDER=supabase in .env and restart the app.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
