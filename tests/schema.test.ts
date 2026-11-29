import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { WishlistDocumentSchema } from "@/lib/schemas/wishlist";
import { isSafeHttpUrl, sanitizeText, sanitizeUrl } from "@/lib/security/sanitize";
import { isPrivateIp } from "@/lib/url/ssrf";
import { estimateRequestCost, calculateActualCost } from "@/lib/ai/pricing";
import { extractProductMetadata } from "@/lib/url/extract-metadata";
import { pricesFromTargetHtml, targetTcinFromUrl } from "@/lib/url/target-price";

describe("wishlist schema", () => {
  it("validates the sample wishlist JSON", () => {
    const raw = readFileSync(path.join(process.cwd(), "data", "wishlist.json"), "utf8");
    const parsed = WishlistDocumentSchema.parse(JSON.parse(raw));
    expect(parsed.products.length).toBeGreaterThan(0);
    expect(parsed.products.every((p) => typeof p.name === "string")).toBe(true);
  });
});

describe("sanitize + ssrf helpers", () => {
  it("rejects unsafe URL schemes", () => {
    expect(isSafeHttpUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeHttpUrl("https://example.com/item")).toBe(true);
    expect(sanitizeUrl("data:text/html,hi")).toBeNull();
  });

  it("strips tags from descriptions", () => {
    expect(sanitizeText('<img src=x onerror="alert(1)">Hello')).toBe("Hello");
  });

  it("detects private IPs", () => {
    expect(isPrivateIp("127.0.0.1")).toBe(true);
    expect(isPrivateIp("10.0.0.5")).toBe(true);
    expect(isPrivateIp("8.8.8.8")).toBe(false);
  });
});

describe("AI cost estimates", () => {
  it("estimates and calculates costs", () => {
    const estimate = estimateRequestCost({
      estimatedInputTokens: 1000,
      maxOutputTokens: 1000,
      maxWebSearches: 2,
    });
    expect(estimate).toBeGreaterThan(0);

    const actual = calculateActualCost({
      inputTokens: 1000,
      outputTokens: 500,
      webSearchCalls: 1,
    });
    expect(actual).toBeGreaterThan(0);
  });
});

describe("metadata extraction", () => {
  it("reads JSON-LD product data", () => {
    const html = `
      <html><head>
        <script type="application/ld+json">
          {"@type":"Product","name":"Demo Toy","description":"Fun","brand":{"@type":"Brand","name":"DemoCo"},"image":"https://cdn.example.com/toy.jpg","offers":{"@type":"Offer","price":"19.99","priceCurrency":"USD"}}
        </script>
      </head><body></body></html>
    `;
    const meta = extractProductMetadata(html, "https://shop.example.com/toy");
    expect(meta.name).toBe("Demo Toy");
    expect(meta.price).toBe(19.99);
    expect(meta.source).toBe("json-ld");
  });

  it("falls back to open graph tags", () => {
    const html = `
      <html><head>
        <meta property="og:title" content="OG Product" />
        <meta property="og:description" content="Nice item" />
        <meta property="product:price:amount" content="12.50" />
        <meta property="og:image" content="https://cdn.example.com/og.jpg" />
      </head></html>
    `;
    const meta = extractProductMetadata(html, "https://shop.example.com/og");
    expect(meta.name).toBe("OG Product");
    expect(meta.price).toBe(12.5);
  });

  it("reads PacSun ProductGroup variants and salesPrice", () => {
    const html = `
      <html><head>
        <script type="application/ld+json">
          {"@type":"ProductGroup","name":"PacSun Jacket","hasVariant":[
            {"@type":"Product","name":"PacSun Jacket","image":"https://cdn.example.com/j.jpg",
             "offers":{"@type":"Offer","price":"89.95","priceCurrency":"USD"}}
          ]}
        </script>
      </head><body>
        <script>{"price":89.95,"globalPrice":"$89.95","usPrice":65.95,"priceBook":"salePrice","salesPrice":65.95,"salesPriceFormatted":"$65.95"}</script>
      </body></html>
    `;
    const meta = extractProductMetadata(
      html,
      "https://www.pacsun.com/pacsun/jacket-123.html",
    );
    expect(meta.name).toBe("PacSun Jacket");
    expect(meta.price).toBe(65.95);
    expect(meta.listPrice).toBe(89.95);
  });

  it("reads Target current_retail / reg_retail from embedded JSON", () => {
    const html = `<html><body>
      <script>window.__PRELOADED={"current_retail":74.99,"reg_retail":79.99,"formatted_current_price":"$74.99"}</script>
    </body></html>`;
    const meta = extractProductMetadata(
      html,
      "https://www.target.com/p/dualsense-wireless-controller-for-playstation-5-gray-camo/-/A-94614674",
    );
    expect(meta.price).toBe(74.99);
    expect(meta.listPrice).toBe(79.99);
    expect(
      targetTcinFromUrl(
        "https://www.target.com/p/dualsense-wireless-controller-for-playstation-5-gray-camo/-/A-94614674",
      ),
    ).toBe("94614674");
    expect(pricesFromTargetHtml(html)).toEqual({ salePrice: 74.99, listPrice: 79.99 });
  });
});
