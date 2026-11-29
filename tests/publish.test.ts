import { describe, expect, it, beforeEach, afterEach } from "vitest";
import { rm } from "node:fs/promises";
import path from "node:path";
import { getRepositories, resetRepositoriesForTests } from "@/lib/repositories";
import { newId, nowIso } from "@/lib/schemas/collections";
import { buildPublicWishlistDocument } from "@/lib/services/publish";

const TEST_DIR = path.join(process.cwd(), "data", "tmp-test", "collections-publish");

describe("public export sanitization", () => {
  beforeEach(async () => {
    process.env.WISHSOUTS_COLLECTIONS_DIR = TEST_DIR;
    resetRepositoriesForTests();
    await rm(TEST_DIR, { recursive: true, force: true });
  });

  afterEach(async () => {
    resetRepositoriesForTests();
    await rm(TEST_DIR, { recursive: true, force: true });
    delete process.env.WISHSOUTS_COLLECTIONS_DIR;
  });

  it("exports only approved products and offers", async () => {
    const repos = getRepositories();
    const stamp = nowIso();
    const profileId = newId();
    const wishlistId = newId();
    const approvedProductId = newId();
    const hiddenProductId = newId();

    await repos.profiles.replaceAll([
      {
        id: profileId,
        displayName: "Juliet",
        welcomeMessage: "Hello",
        profileImageUrl: null,
        ageNote: null,
        ageYears: 7,
        genderPreference: "girl",
        createdAt: stamp,
        updatedAt: stamp,
      },
    ]);
    await repos.wishlists.replaceAll([
      {
        id: wishlistId,
        profileId,
        slug: "juliet-christmas",
        title: "Juliet's Christmas Wishlist",
        subtitle: null,
        shareTitle: "Juliet's list",
        currency: "USD",
        locale: "en-US",
        defaultSort: "displayOrder",
        showDemoBadge: true,
        enablePublicAi: true,
        isPublic: true,
        createdAt: stamp,
        updatedAt: stamp,
      },
    ]);
    await repos.products.replaceAll([
      {
        id: approvedProductId,
        name: "Visible Toy",
        description: "Shown",
        imageUrl: null,
        category: "Toys",
        brand: null,
        modelNumber: null,
        upc: null,
        originalPrice: 10,
        sourceUrl: null,
        recommendedAgeMin: null,
        recommendedAgeMax: null,
        interests: [],
        isDemo: false,
        approved: true,
        lastCheckedAt: null,
        createdAt: stamp,
        updatedAt: stamp,
      },
      {
        id: hiddenProductId,
        name: "Hidden Toy",
        description: "Not shown",
        imageUrl: null,
        category: "Toys",
        brand: null,
        modelNumber: null,
        upc: null,
        originalPrice: 20,
        sourceUrl: null,
        recommendedAgeMin: null,
        recommendedAgeMax: null,
        interests: [],
        isDemo: false,
        approved: false,
        lastCheckedAt: null,
        createdAt: stamp,
        updatedAt: stamp,
      },
    ]);
    await repos.productOffers.replaceAll([
      {
        id: newId(),
        productId: approvedProductId,
        retailer: "Amazon",
        price: 9,
        shipping: 0,
        currency: "USD",
        url: "https://www.amazon.com/dp/TEST",
        inStock: true,
        condition: "new",
        matchConfidence: "high",
        notes: null,
        isPreferred: true,
        approved: true,
        retrievedAt: stamp,
        createdAt: stamp,
        updatedAt: stamp,
      },
      {
        id: newId(),
        productId: approvedProductId,
        retailer: "Spam Shop",
        price: 1,
        shipping: 0,
        currency: "USD",
        url: "https://example.com/spam",
        inStock: true,
        condition: "new",
        matchConfidence: "low",
        notes: null,
        isPreferred: false,
        approved: false,
        retrievedAt: stamp,
        createdAt: stamp,
        updatedAt: stamp,
      },
    ]);
    await repos.wishlistItems.replaceAll([
      {
        id: newId(),
        wishlistId,
        productId: approvedProductId,
        priority: "high",
        isTopWish: true,
        preferredColor: null,
        preferredSize: null,
        preferredVariation: null,
        displayOrder: 0,
        notes: null,
        reservedByName: null,
        reservedAt: null,
        createdAt: stamp,
        updatedAt: stamp,
      },
      {
        id: newId(),
        wishlistId,
        productId: hiddenProductId,
        priority: "low",
        isTopWish: false,
        preferredColor: null,
        preferredSize: null,
        preferredVariation: null,
        displayOrder: 1,
        notes: null,
        reservedByName: null,
        reservedAt: null,
        createdAt: stamp,
        updatedAt: stamp,
      },
    ]);

    const doc = await buildPublicWishlistDocument(wishlistId);
    expect(doc.products).toHaveLength(1);
    expect(doc.products[0]?.name).toBe("Visible Toy");
    expect(doc.products[0]?.offers).toHaveLength(1);
    expect(doc.products[0]?.offers[0]?.retailer).toBe("Amazon");
    expect(doc.display.enablePublicAi).toBe(false);
    expect(doc).not.toHaveProperty("recommendations");
  });
});
