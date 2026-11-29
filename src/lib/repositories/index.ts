import {
  CategoriesCollectionSchema,
  PriceHistoryCollectionSchema,
  ProductOffersCollectionSchema,
  ProductsCollectionSchema,
  ProfilesCollectionSchema,
  RecommendationsCollectionSchema,
  WishlistItemsCollectionSchema,
  WishlistsCollectionSchema,
} from "@/lib/schemas/collections";
import { createJsonRepository } from "@/lib/repositories/json-repository";
import { createSupabaseRepositories } from "@/lib/repositories/supabase";
import type { Repository, WishScoutsRepositories } from "@/lib/repositories/types";

export type { Repository, WishScoutsRepositories };

export type StorageProvider = "json" | "supabase";

export function getStorageProvider(): StorageProvider {
  const raw = (process.env.STORAGE_PROVIDER ?? "json").trim().toLowerCase();
  return raw === "supabase" ? "supabase" : "json";
}

let singleton: WishScoutsRepositories | null = null;
let singletonProvider: StorageProvider | null = null;

function createJsonRepositories(): WishScoutsRepositories {
  return {
    profiles: createJsonRepository({
      name: "profiles",
      schema: ProfilesCollectionSchema,
    }),
    wishlists: createJsonRepository({
      name: "wishlists",
      schema: WishlistsCollectionSchema,
    }),
    wishlistItems: createJsonRepository({
      name: "wishlistItems",
      schema: WishlistItemsCollectionSchema,
    }),
    products: createJsonRepository({
      name: "products",
      schema: ProductsCollectionSchema,
    }),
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
}

export function getRepositories(): WishScoutsRepositories {
  const provider = getStorageProvider();
  if (singleton && singletonProvider === provider) return singleton;

  singleton =
    provider === "supabase" ? createSupabaseRepositories() : createJsonRepositories();
  singletonProvider = provider;
  return singleton;
}

/** Test helper */
export function resetRepositoriesForTests(): void {
  singleton = null;
  singletonProvider = null;
}
