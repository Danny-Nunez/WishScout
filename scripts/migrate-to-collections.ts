import { config } from "dotenv";
config({ path: ".env" });
config({ path: ".env.local", override: true });

import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { CategorySchema, WishlistDocumentSchema } from "../src/lib/schemas/wishlist";
import {
  newId,
  nowIso,
  type CatalogProduct,
  type CategoryRecord,
  type ProductOfferRecord,
  type ProfileRecord,
  type WishlistItemRecord,
  type WishlistRecord,
} from "../src/lib/schemas/collections";
import { getRepositories } from "../src/lib/repositories";
import { publishWishlistSnapshot } from "../src/lib/services/publish";

async function exists(p: string) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const legacyPath = path.join(process.cwd(), "data", "wishlist.json");
  if (!(await exists(legacyPath))) {
    throw new Error("data/wishlist.json not found");
  }

  const repos = getRepositories();
  const existingWishlists = await repos.wishlists.list();
  if (existingWishlists.length > 0) {
    console.log("Collections already seeded — republishing public snapshot only.");
    await publishWishlistSnapshot(existingWishlists[0].id);
    return;
  }

  const legacy = WishlistDocumentSchema.parse(
    JSON.parse(await readFile(legacyPath, "utf8")),
  );
  const stamp = nowIso();

  const profileId = newId();
  const wishlistId = newId();

  const profile: ProfileRecord = {
    id: profileId,
    displayName: legacy.profile.name,
    welcomeMessage: legacy.profile.welcomeMessage,
    profileImageUrl: legacy.profile.profileImageUrl,
    ageNote: legacy.profile.ageNote ?? null,
    ageYears: null,
    genderPreference: "girl",
    createdAt: stamp,
    updatedAt: stamp,
  };

  const wishlist: WishlistRecord = {
    id: wishlistId,
    profileId,
    slug: "juliet-christmas",
    title: legacy.config.title,
    subtitle: legacy.config.subtitle ?? null,
    shareTitle: legacy.config.shareTitle,
    currency: "USD",
    locale: legacy.config.locale,
    defaultSort: legacy.display.defaultSort,
    showDemoBadge: legacy.display.showDemoBadge,
    enablePublicAi: legacy.display.enablePublicAi,
    isPublic: true,
    createdAt: stamp,
    updatedAt: stamp,
  };

  const products: CatalogProduct[] = [];
  const offers: ProductOfferRecord[] = [];
  const items: WishlistItemRecord[] = [];
  const idMap = new Map<string, string>();

  for (const product of legacy.products) {
    const productId = newId();
    idMap.set(product.id, productId);
    products.push({
      id: productId,
      name: product.name,
      description: product.description,
      imageUrl: product.imageUrl,
      category: product.category,
      brand: product.brand ?? null,
      modelNumber: product.modelNumber ?? null,
      upc: product.upc ?? null,
      originalPrice: product.originalPrice,
      sourceUrl: product.sourceUrl ?? null,
      recommendedAgeMin: null,
      recommendedAgeMax: null,
      interests: [],
      isDemo: product.isDemo,
      approved: true,
      lastCheckedAt: product.lastCheckedAt,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    });

    for (const offer of product.offers) {
      offers.push({
        id: newId(),
        productId,
        retailer: offer.retailer,
        price: offer.price,
        shipping: offer.shipping,
        currency: "USD",
        url: offer.url,
        inStock: offer.inStock,
        condition: offer.condition,
        matchConfidence: offer.matchConfidence,
        notes: offer.notes ?? null,
        isPreferred: offer.isPreferred,
        approved: true,
        retrievedAt: offer.retrievedAt,
        createdAt: stamp,
        updatedAt: stamp,
      });
    }

    items.push({
      id: newId(),
      wishlistId,
      productId,
      priority: product.priority,
      isTopWish: product.isTopWish,
      preferredColor: product.preferredColor ?? null,
      preferredSize: product.preferredSize ?? null,
      preferredVariation: product.preferredVariation ?? null,
      displayOrder: product.displayOrder,
      notes: null,
      reservedByName: null,
      reservedAt: null,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    });
  }

  const categories: CategoryRecord[] = CategorySchema.options.map((name) => ({
    id: newId(),
    name,
    description: null,
    createdAt: stamp,
    updatedAt: stamp,
  }));

  await repos.profiles.replaceAll([profile]);
  await repos.wishlists.replaceAll([wishlist]);
  await repos.products.replaceAll(products);
  await repos.productOffers.replaceAll(offers);
  await repos.wishlistItems.replaceAll(items);
  await repos.categories.replaceAll(categories);
  await repos.priceHistory.replaceAll([]);
  await repos.recommendations.replaceAll([]);

  await publishWishlistSnapshot(wishlistId);

  console.log(`Migrated ${products.length} products into collections.`);
  console.log(`Juliet wishlist id: ${wishlistId}`);
  console.log(`Profile id: ${profileId}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
