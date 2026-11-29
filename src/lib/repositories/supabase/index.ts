import type { WishScoutsRepositories } from "@/lib/repositories/types";
import { createSupabaseTableRepository } from "@/lib/repositories/supabase/table-repository";
import { createSupabaseRecommendationsRepository } from "@/lib/repositories/supabase/recommendations-repository";
import {
  categoryFromDb,
  categoryToDb,
  offerFromDb,
  offerToDb,
  priceHistoryFromDb,
  priceHistoryToDb,
  productFromDb,
  productToDb,
  profileFromDb,
  profileToDb,
  wishlistFromDb,
  wishlistItemFromDb,
  wishlistItemToDb,
  wishlistToDb,
} from "@/lib/repositories/supabase/mappers";

export function createSupabaseRepositories(): WishScoutsRepositories {
  return {
    profiles: createSupabaseTableRepository({
      table: "profiles",
      fromDb: profileFromDb,
      toDb: profileToDb,
    }),
    wishlists: createSupabaseTableRepository({
      table: "wishlists",
      fromDb: wishlistFromDb,
      toDb: wishlistToDb,
    }),
    wishlistItems: createSupabaseTableRepository({
      table: "wishlist_items",
      fromDb: wishlistItemFromDb,
      toDb: wishlistItemToDb,
    }),
    products: createSupabaseTableRepository({
      table: "products",
      fromDb: productFromDb,
      toDb: productToDb,
    }),
    productOffers: createSupabaseTableRepository({
      table: "product_offers",
      fromDb: offerFromDb,
      toDb: offerToDb,
    }),
    priceHistory: createSupabaseTableRepository({
      table: "price_history",
      fromDb: priceHistoryFromDb,
      toDb: priceHistoryToDb,
    }),
    recommendations: createSupabaseRecommendationsRepository(),
    categories: createSupabaseTableRepository({
      table: "categories",
      fromDb: categoryFromDb,
      toDb: categoryToDb,
    }),
  };
}
