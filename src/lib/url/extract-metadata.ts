import * as cheerio from "cheerio";

export type ExtractedProductMeta = {
  name: string | null;
  description: string | null;
  imageUrl: string | null;
  /** Current / sale price when available */
  price: number | null;
  /** Pre-discount list / "was" price when available */
  listPrice: number | null;
  currency: string | null;
  brand: string | null;
  sku: string | null;
  gtin: string | null;
  availability: string | null;
  retailer: string | null;
  source: "json-ld" | "open-graph" | "meta" | "none";
};

function parsePrice(value: unknown): number | null {
  let num: number | null = null;
  if (typeof value === "number" && Number.isFinite(value)) num = value;
  else if (typeof value === "string") {
    const cleaned = value.replace(/[^0-9.]/g, "");
    const parsed = Number(cleaned);
    num = Number.isFinite(parsed) ? parsed : null;
  }
  // Ignore placeholder / empty-cart zeros that some retailer pages emit.
  if (num == null || num <= 0) return null;
  return Math.round(num * 100) / 100;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function findProductNodes(data: unknown): Record<string, unknown>[] {
  const results: Record<string, unknown>[] = [];
  const visit = (node: unknown) => {
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    const obj = asRecord(node);
    if (!obj) return;
    const type = obj["@type"];
    const types = Array.isArray(type) ? type : type ? [type] : [];
    if (types.some((t) => String(t).toLowerCase() === "product")) {
      results.push(obj);
    }
    if (obj["@graph"]) visit(obj["@graph"]);
  };
  visit(data);
  return results;
}

function pricesFromOffer(offer: Record<string, unknown>): {
  price: number | null;
  listPrice: number | null;
  currency: string | null;
  availability: string | null;
} {
  let price = parsePrice(offer.price ?? offer.lowPrice);
  let listPrice = parsePrice(offer.highPrice);
  let currency = typeof offer.priceCurrency === "string" ? offer.priceCurrency : null;
  let availability = typeof offer.availability === "string" ? offer.availability : null;

  const specs = Array.isArray(offer.priceSpecification)
    ? offer.priceSpecification
    : offer.priceSpecification
      ? [offer.priceSpecification]
      : [];

  for (const spec of specs) {
    const row = asRecord(spec);
    if (!row) continue;
    const amount = parsePrice(row.price);
    if (amount == null) continue;
    const priceType = String(row.priceType ?? row["@type"] ?? "").toLowerCase();
    if (priceType.includes("listprice") || priceType.includes("regular")) {
      listPrice = amount;
    } else if (priceType.includes("saleprice") || priceType.includes("sale")) {
      price = amount;
    } else if (price == null) {
      price = amount;
    }
  }

  return { price, listPrice, currency, availability };
}

function fromJsonLd(html: string, pageUrl: string): ExtractedProductMeta | null {
  const $ = cheerio.load(html);
  const scripts = $('script[type="application/ld+json"]');
  for (const el of scripts.toArray()) {
    const raw = $(el).html();
    if (!raw) continue;
    try {
      const data: unknown = JSON.parse(raw);
      const products = findProductNodes(data);
      for (const product of products) {
        const offers = product.offers;
        let price: number | null = null;
        let listPrice: number | null = null;
        let currency: string | null = null;
        let availability: string | null = null;
        const offerList = Array.isArray(offers) ? offers : offers ? [offers] : [];
        for (const offer of offerList) {
          const o = asRecord(offer);
          if (!o) continue;
          const parsed = pricesFromOffer(o);
          price = parsed.price ?? price;
          listPrice = parsed.listPrice ?? listPrice;
          currency = parsed.currency ?? currency;
          availability = parsed.availability ?? availability;
        }
        const brandObj = asRecord(product.brand);
        const image = product.image;
        let imageUrl: string | null = null;
        if (typeof image === "string") imageUrl = image;
        else if (Array.isArray(image) && typeof image[0] === "string") imageUrl = image[0];
        else if (asRecord(image)?.url && typeof asRecord(image)!.url === "string") {
          imageUrl = String(asRecord(image)!.url);
        }

        return {
          name: typeof product.name === "string" ? product.name : null,
          description: typeof product.description === "string" ? product.description : null,
          imageUrl,
          price,
          listPrice,
          currency,
          brand:
            typeof product.brand === "string"
              ? product.brand
              : typeof brandObj?.name === "string"
                ? brandObj.name
                : null,
          sku: typeof product.sku === "string" ? product.sku : null,
          gtin:
            typeof product.gtin === "string"
              ? product.gtin
              : typeof product.gtin13 === "string"
                ? product.gtin13
                : typeof product.upc === "string"
                  ? product.upc
                  : null,
          availability,
          retailer: new URL(pageUrl).hostname.replace(/^www\./, ""),
          source: "json-ld",
        };
      }
    } catch {
      // untrusted page JSON — ignore parse errors
    }
  }
  return null;
}

function metaContent($: cheerio.CheerioAPI, ...keys: string[]): string | null {
  for (const key of keys) {
    const content =
      $(`meta[property="${key}"]`).attr("content") ||
      $(`meta[name="${key}"]`).attr("content");
    if (content?.trim()) return content.trim();
  }
  return null;
}

function fromEmbeddedJsonPrices(html: string): { price: number | null; listPrice: number | null } {
  // Walmart and similar SPA pages embed prices in JSON blobs.
  const current =
    html.match(/"currentPrice"\s*:\s*\{\s*"price"\s*:\s*([\d.]+)/i) ||
    html.match(/"priceDisplay"\s*:\s*"\$([\d.]+)"/i);
  const was =
    html.match(/"wasPrice"\s*:\s*\{\s*"price"\s*:\s*([\d.]+)/i) ||
    html.match(/"comparisonPrice"\s*:\s*\{\s*"price"\s*:\s*([\d.]+)/i) ||
    html.match(/"listPrice"\s*:\s*\{\s*"price"\s*:\s*([\d.]+)/i);
  return {
    price: parsePrice(current?.[1] ?? null),
    listPrice: parsePrice(was?.[1] ?? null),
  };
}

function fromDomHints(html: string): { price: number | null; listPrice: number | null } {
  const $ = cheerio.load(html);
  const saleSelectors = [
    "[data-product-price]",
    "[data-sale-price]",
    ".product-price-sale",
    ".sale-price",
    ".price--sale",
    ".product__price--sale",
  ];
  const listSelectors = [
    "[data-compare-at-price]",
    "[data-list-price]",
    "[data-original-price]",
    ".product-price-original",
    ".was-price",
    ".price--compare",
    ".product__price--compare",
    "s.price",
    "del.price",
  ];

  let price: number | null = null;
  let listPrice: number | null = null;

  for (const selector of saleSelectors) {
    const el = $(selector).first();
    const attr =
      el.attr("data-product-price") ||
      el.attr("data-sale-price") ||
      el.attr("content") ||
      el.text();
    price = parsePrice(attr) ?? price;
    if (price != null) break;
  }
  for (const selector of listSelectors) {
    const el = $(selector).first();
    const attr =
      el.attr("data-compare-at-price") ||
      el.attr("data-list-price") ||
      el.attr("data-original-price") ||
      el.attr("content") ||
      el.text();
    listPrice = parsePrice(attr) ?? listPrice;
    if (listPrice != null) break;
  }

  if (price == null || listPrice == null) {
    const embedded = fromEmbeddedJsonPrices(html);
    price = price ?? embedded.price;
    listPrice = listPrice ?? embedded.listPrice;
  }

  return { price, listPrice };
}

function fromOpenGraph(html: string, pageUrl: string): ExtractedProductMeta {
  const $ = cheerio.load(html);
  const priceAmount = metaContent($, "product:price:amount", "og:price:amount");
  const listAmount = metaContent(
    $,
    "product:original_price:amount",
    "product:pretax_price:amount",
    "og:price:standard_amount",
  );
  const dom = fromDomHints(html);
  return {
    name: metaContent($, "og:title", "twitter:title") || $("title").first().text().trim() || null,
    description:
      metaContent($, "og:description", "twitter:description", "description") || null,
    imageUrl: metaContent($, "og:image", "twitter:image") || null,
    price: parsePrice(priceAmount) ?? dom.price,
    listPrice: parsePrice(listAmount) ?? dom.listPrice,
    currency: metaContent($, "product:price:currency", "og:price:currency"),
    brand: metaContent($, "product:brand", "og:brand"),
    sku: metaContent($, "product:retailer_item_id", "product:sku"),
    gtin: metaContent($, "product:retailer_part_no", "product:gtin"),
    availability: metaContent($, "product:availability", "og:availability"),
    retailer: new URL(pageUrl).hostname.replace(/^www\./, ""),
    source: priceAmount || metaContent($, "og:title") ? "open-graph" : "meta",
  };
}

/**
 * Extract product metadata from untrusted HTML.
 * Never execute scripts; treat all content as data only.
 */
export function extractProductMetadata(html: string, pageUrl: string): ExtractedProductMeta {
  const jsonLd = fromJsonLd(html, pageUrl);
  const og = fromOpenGraph(html, pageUrl);
  const dom = fromDomHints(html);

  if (jsonLd?.name && (jsonLd.price != null || jsonLd.imageUrl)) {
    const price = jsonLd.price ?? og.price ?? dom.price;
    let listPrice = jsonLd.listPrice ?? og.listPrice ?? dom.listPrice;
    if (listPrice != null && price != null && listPrice <= price) listPrice = null;
    return {
      ...jsonLd,
      price,
      listPrice,
      description: jsonLd.description ?? og.description,
      imageUrl: jsonLd.imageUrl ?? og.imageUrl,
      brand: jsonLd.brand ?? og.brand,
      currency: jsonLd.currency ?? og.currency,
    };
  }

  if (jsonLd) {
    const price = jsonLd.price ?? og.price ?? dom.price;
    let listPrice = jsonLd.listPrice ?? og.listPrice ?? dom.listPrice;
    if (listPrice != null && price != null && listPrice <= price) listPrice = null;
    return {
      name: jsonLd.name ?? og.name,
      description: jsonLd.description ?? og.description,
      imageUrl: jsonLd.imageUrl ?? og.imageUrl,
      price,
      listPrice,
      currency: jsonLd.currency ?? og.currency,
      brand: jsonLd.brand ?? og.brand,
      sku: jsonLd.sku ?? og.sku,
      gtin: jsonLd.gtin ?? og.gtin,
      availability: jsonLd.availability ?? og.availability,
      retailer: jsonLd.retailer ?? og.retailer,
      source: "json-ld",
    };
  }

  let listPrice = og.listPrice ?? dom.listPrice;
  const price = og.price ?? dom.price;
  if (listPrice != null && price != null && listPrice <= price) listPrice = null;
  return og.name
    ? { ...og, price, listPrice }
    : { ...og, price, listPrice, source: "none" };
}
