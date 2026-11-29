import { describe, expect, it } from "vitest";
import {
  DiscoveryQuerySchema,
  RecommendationItemSchema,
  newId,
  nowIso,
} from "@/lib/schemas/collections";
import { hashDiscoveryQuery } from "@/lib/ai/discovery";

describe("discovery validation", () => {
  it("validates discovery queries", () => {
    const query = DiscoveryQuerySchema.parse({
      ageMin: 5,
      ageMax: 9,
      genderPreference: "girl",
      interests: ["LEGO"],
      country: "US",
      occasion: "Christmas",
      minBudget: 10,
      maxBudget: 40,
      shoeSize: "1Y",
      clothingSize: "7/8",
      categories: ["Toys"],
      preferredRetailers: ["Amazon"],
      count: 5,
    });
    expect(query.ageMax).toBe(9);
    expect(query.shoeSize).toBe("1Y");
    expect(query.clothingSize).toBe("7/8");
  });

  it("hashes equivalent queries consistently", () => {
    const a = DiscoveryQuerySchema.parse({
      ageMin: 5,
      ageMax: 8,
      interests: ["Art", "Lego"],
      categories: ["Toys", "Books"],
      preferredRetailers: ["Target", "Amazon"],
      shoeSize: "1Y",
      clothingSize: "7/8",
      count: 4,
    });
    const b = DiscoveryQuerySchema.parse({
      ageMin: 5,
      ageMax: 8,
      interests: ["lego", "art"],
      categories: ["Books", "Toys"],
      preferredRetailers: ["amazon", "target"],
      shoeSize: "1y",
      clothingSize: "7/8",
      count: 4,
    });
    expect(hashDiscoveryQuery(a)).toBe(hashDiscoveryQuery(b));
  });

  it("changes hash when shoe or clothing size changes", () => {
    const base = DiscoveryQuerySchema.parse({
      ageMin: 8,
      ageMax: 9,
      interests: ["shoes"],
      shoeSize: "1Y",
      clothingSize: "7/8",
      count: 20,
    });
    const otherShoe = DiscoveryQuerySchema.parse({
      ...base,
      shoeSize: "2Y",
    });
    expect(hashDiscoveryQuery(base)).not.toBe(hashDiscoveryQuery(otherShoe));
  });

  it("requires recommendation fields and allows null unverified data", () => {
    const item = RecommendationItemSchema.parse({
      id: newId(),
      name: "Sensory Squishy",
      brand: null,
      model: null,
      description: "A soft toy",
      imageUrl: null,
      category: "Toys",
      recommendedAgeMin: 5,
      recommendedAgeMax: 10,
      interests: ["sensory"],
      advertisedPrice: null,
      retailer: null,
      productUrl: null,
      sourceUrls: [],
      recommendationReason: "Matches sensory interest",
      researchTimestamp: nowIso(),
      popularityEvidence: null,
      suggestionKind: "ai_suggestion",
      status: "pending",
    });
    expect(item.advertisedPrice).toBeNull();
    expect(item.suggestionKind).toBe("ai_suggestion");
  });
});
