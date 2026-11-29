import { describe, expect, it } from "vitest";
import {
  computeLowestPrice,
  computeSavings,
  sortOffersByPrice,
} from "@/lib/pricing/calculate";
import { filterProducts, sortProducts } from "@/lib/pricing/sort";
import type { Product } from "@/lib/schemas/wishlist";

function product(partial: Partial<Product> & Pick<Product, "id" | "name">): Product {
  const now = "2025-11-20T15:00:00.000Z";
  return {
    description: "",
    imageUrl: null,
    category: "Toys",
    priority: "medium",
    isTopWish: false,
    originalPrice: 50,
    displayOrder: 0,
    offers: [],
    lastCheckedAt: null,
    isDemo: false,
    reservedByName: null,
    reservedAt: null,
    createdAt: now,
    updatedAt: now,
    ...partial,
  };
}

describe("pricing helpers", () => {
  it("sorts offers by total price and ignores missing prices", () => {
    const sorted = sortOffersByPrice([
      {
        id: "a",
        retailer: "A",
        price: 20,
        shipping: 5,
        currency: "USD",
        url: "https://example.com/a",
        inStock: true,
        condition: "new",
        matchConfidence: "high",
        retrievedAt: "2025-11-20T15:00:00.000Z",
        isPreferred: false,
      },
      {
        id: "b",
        retailer: "B",
        price: null,
        shipping: null,
        currency: "USD",
        url: "https://example.com/b",
        inStock: true,
        condition: "new",
        matchConfidence: "low",
        retrievedAt: "2025-11-20T15:00:00.000Z",
        isPreferred: false,
      },
      {
        id: "c",
        retailer: "C",
        price: 22,
        shipping: 0,
        currency: "USD",
        url: "https://example.com/c",
        inStock: true,
        condition: "new",
        matchConfidence: "high",
        retrievedAt: "2025-11-20T15:00:00.000Z",
        isPreferred: false,
      },
    ]);

    expect(sorted.map((o) => o.id)).toEqual(["c", "a", "b"]);
  });

  it("computes lowest price and savings programmatically", () => {
    const p = product({
      id: "1",
      name: "Demo",
      originalPrice: 40,
      offers: [
        {
          id: "o1",
          retailer: "Target",
          price: 30,
          shipping: 0,
          currency: "USD",
          url: "https://example.com/1",
          inStock: true,
          condition: "new",
          matchConfidence: "high",
          retrievedAt: "2025-11-20T15:00:00.000Z",
          isPreferred: false,
        },
        {
          id: "o2",
          retailer: "Amazon",
          price: 28,
          shipping: 5,
          currency: "USD",
          url: "https://example.com/2",
          inStock: true,
          condition: "new",
          matchConfidence: "high",
          retrievedAt: "2025-11-20T15:00:00.000Z",
          isPreferred: false,
        },
      ],
    });

    expect(computeLowestPrice(p)).toBe(30);
    expect(computeSavings(p)).toBe(10);
  });

  it("returns null savings and prices when missing", () => {
    const p = product({ id: "2", name: "Empty", originalPrice: null, offers: [] });
    expect(computeLowestPrice(p)).toBeNull();
    expect(computeSavings(p)).toBeNull();
  });

  it("filters and sorts products", () => {
    const products = [
      product({
        id: "a",
        name: "Zebra",
        category: "Books",
        displayOrder: 2,
        originalPrice: 10,
        offers: [
          {
            id: "o",
            retailer: "Store",
            price: 10,
            shipping: 0,
            currency: "USD",
            url: "https://example.com",
            inStock: true,
            condition: "new",
            matchConfidence: "high",
            retrievedAt: "2025-11-20T15:00:00.000Z",
            isPreferred: false,
          },
        ],
      }),
      product({
        id: "b",
        name: "Apple",
        category: "Toys",
        priority: "top",
        isTopWish: true,
        displayOrder: 1,
        originalPrice: 60,
        offers: [
          {
            id: "o",
            retailer: "Store",
            price: 60,
            shipping: 0,
            currency: "USD",
            url: "https://example.com",
            inStock: true,
            condition: "new",
            matchConfidence: "high",
            retrievedAt: "2025-11-20T15:00:00.000Z",
            isPreferred: false,
          },
        ],
      }),
    ];

    expect(filterProducts(products, { category: "Toys" }).map((p) => p.id)).toEqual(["b"]);
    expect(filterProducts(products, { maxPrice: 20 }).map((p) => p.id)).toEqual(["a"]);
    expect(sortProducts(products, "name").map((p) => p.id)).toEqual(["b", "a"]);
    expect(sortProducts(products, "priority")[0]?.id).toBe("b");
  });
});
