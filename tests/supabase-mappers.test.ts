import { describe, expect, it } from "vitest";
import {
  productFromDb,
  productToDb,
  profileFromDb,
  profileToDb,
  recommendationRunFromDb,
} from "@/lib/repositories/supabase/mappers";

describe("supabase mappers", () => {
  it("round-trips a profile record", () => {
    const profile = profileFromDb({
      id: "11111111-1111-4111-8111-111111111111",
      display_name: "Juliet",
      welcome_message: "Hi",
      profile_image_url: null,
      age_note: "8",
      age_years: 8,
      gender_preference: "girl",
      created_at: "2026-11-28T00:00:00.000Z",
      updated_at: "2026-11-28T00:00:00.000Z",
    });
    expect(profile.displayName).toBe("Juliet");
    expect(profileToDb(profile).display_name).toBe("Juliet");
  });

  it("normalizes Supabase +00:00 timestamps to Z", () => {
    const product = productFromDb({
      id: "22222222-2222-4222-8222-222222222222",
      name: "Toy",
      description: "",
      image_url: null,
      category: "Toys",
      brand: null,
      model_number: null,
      upc: null,
      original_price: null,
      source_url: null,
      recommended_age_min: null,
      recommended_age_max: null,
      interests: [],
      is_demo: false,
      approved: true,
      last_checked_at: "2026-11-28T19:51:55.893+00:00",
      created_at: "2026-11-28T19:51:55.893+00:00",
      updated_at: "2026-11-28T19:51:55.893+00:00",
    });
    expect(product.createdAt).toBe("2026-11-28T19:51:55.893Z");
    expect(product.lastCheckedAt).toBe("2026-11-28T19:51:55.893Z");
  });

  it("round-trips a product record", () => {
    const product = productFromDb({
      id: "22222222-2222-4222-8222-222222222222",
      name: "LEGO Set",
      description: "Fun",
      image_url: "/images/products/x.jpg",
      category: "Toys",
      brand: "LEGO",
      model_number: "123",
      upc: null,
      original_price: "19.99",
      source_url: "https://example.com/p",
      recommended_age_min: 5,
      recommended_age_max: 9,
      interests: ["lego"],
      is_demo: false,
      approved: true,
      last_checked_at: null,
      created_at: "2026-11-28T00:00:00.000Z",
      updated_at: "2026-11-28T00:00:00.000Z",
    });
    expect(product.originalPrice).toBe(19.99);
    expect(productToDb(product).image_url).toBe("/images/products/x.jpg");
  });

  it("assembles recommendation runs with nested items", () => {
    const run = recommendationRunFromDb(
      {
        id: "33333333-3333-4333-8333-333333333333",
        query_hash: "abc",
        query: { ageMin: 8, ageMax: 9 },
        cached: false,
        created_at: "2026-11-28T00:00:00.000Z",
        updated_at: "2026-11-28T00:00:00.000Z",
      },
      [],
    );
    expect(run.queryHash).toBe("abc");
    expect(run.items).toEqual([]);
  });
});
