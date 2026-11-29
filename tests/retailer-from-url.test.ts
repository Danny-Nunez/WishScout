import { describe, expect, it } from "vitest";
import {
  retailerFromUrl,
  retailerLogoUrl,
} from "@/lib/url/retailer-from-url";

describe("retailerFromUrl", () => {
  it("maps known domains", () => {
    expect(
      retailerFromUrl(
        "https://www.abercrombie.com/shop/us/kids/p/new-york-crew-sweatshirt-63820923",
      ),
    ).toBe("Abercrombie Kids");
    expect(retailerFromUrl("https://www.amazon.com/dp/B0H7H6SPB8")).toBe("Amazon");
    expect(retailerFromUrl("https://www.target.com/p/foo/-/A-123")).toBe("Target");
  });

  it("falls back to brand-like hostname", () => {
    expect(retailerFromUrl("https://www.cooltoys.example/item/1")).toBe("Cooltoys");
  });

  it("builds a favicon logo URL", () => {
    expect(
      retailerLogoUrl({
        url: "https://www.abercrombie.com/shop/us/kids/p/x",
      }),
    ).toContain("abercrombie.com");
    expect(retailerLogoUrl({ retailer: "Amazon" })).toContain("amazon.com");
  });
});
