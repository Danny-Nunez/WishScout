import type {
  CatalogProduct,
  CategoryRecord,
  PriceHistoryRecord,
  ProductOfferRecord,
  ProfileRecord,
  RecommendationRun,
  WishlistItemRecord,
  WishlistRecord,
} from "@/lib/schemas/collections";

export interface Repository<T extends { id: string }> {
  list(): Promise<T[]>;
  getById(id: string): Promise<T | null>;
  upsert(record: T): Promise<T>;
  delete(id: string): Promise<boolean>;
  replaceAll(records: T[]): Promise<T[]>;
}

export type WishScoutsRepositories = {
  profiles: Repository<ProfileRecord>;
  wishlists: Repository<WishlistRecord>;
  wishlistItems: Repository<WishlistItemRecord>;
  products: Repository<CatalogProduct>;
  productOffers: Repository<ProductOfferRecord>;
  priceHistory: Repository<PriceHistoryRecord>;
  recommendations: Repository<RecommendationRun>;
  categories: Repository<CategoryRecord>;
};
