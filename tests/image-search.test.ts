import { describe, expect, it } from "vitest";
import { scoreImageCandidate, searchProductImages } from "@/lib/url/image-search";

describe("product image search", () => {
  it("scores title matches higher than unrelated urls", () => {
    const query = "Klutz Friendship Bracelets Kit";
    const good = scoreImageCandidate(
      query,
      "https://cdn.example.com/img.jpg",
      "Klutz Friendship Bracelets Kit craft set",
    );
    const bad = scoreImageCandidate(
      query,
      "https://cdn.example.com/city.jpg",
      "Downtown glass building skyline",
    );
    expect(good).toBeGreaterThan(bad);
  });

  it("returns https image candidates for a known product query", async () => {
    let hits = await searchProductImages("Klutz Make Clay Charms Craft Kit", 3);
    if (hits.length === 0) {
      // Bing HTML can flake under load; one retry is enough for CI/local.
      hits = await searchProductImages("Klutz Make Clay Charms", 3);
    }
    expect(hits.length).toBeGreaterThan(0);
    for (const hit of hits) {
      expect(hit.imageUrl.startsWith("https://")).toBe(true);
    }
  }, 45_000);
});
