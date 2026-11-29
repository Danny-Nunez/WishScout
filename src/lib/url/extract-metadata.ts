import * as cheerio from "cheerio";
import {
  guessPreferredColor,
  guessPreferredSize,
  isBlockedProductHtml,
} from "@/lib/url/variant-hints";

function collectImageUrls(image: unknown): string[] {
  const out: string[] = [];
  const push = (value: unknown) => {
    if (typeof value === "string" && value.trim()) out.push(value.trim());
    else if (asRecord(value)?.url && typeof asRecord(value)!.url === "string") {
      out.push(String(asRecord(value)!.url));
    }
  };
  if (Array.isArray(image)) image.forEach(push);
  else push(image);
  return [...new Set(out)];
}

function colorFromProductNode(product: Record<string, unknown>): string | null {
  if (typeof product.color === "string" && product.color.trim()) {
    return product.color.trim();
  }
  const props = Array.isArray(product.additionalProperty)
    ? product.additionalProperty
    : product.additionalProperty
      ? [product.additionalProperty]
      : [];
  for (const prop of props) {
    const row = asRecord(prop);
    if (!row) continue;
    const name = String(row.name ?? "").toLowerCase();
    if ((name === "color" || name === "colour") && typeof row.value === "string") {
      return row.value.trim();
    }
  }
  return null;
}

export type ExtractedProductMeta = {
  name: string | null;
  description: string | null;
  imageUrl: string | null;
  /** All candidate images (variant galleries) when present */
  imageUrls: string[];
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
  color: string | null;
  size: string | null;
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
  const seen = new Set<Record<string, unknown>>();
  const visit = (node: unknown) => {
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    const obj = asRecord(node);
    if (!obj || seen.has(obj)) return;
    seen.add(obj);
    const type = obj["@type"];
    const types = Array.isArray(type) ? type : type ? [type] : [];
    const normalized = types.map((t) => String(t).toLowerCase());
    // PacSun and other SFCC sites use ProductGroup with nested Product variants.
    if (normalized.some((t) => t === "product" || t === "productgroup")) {
      results.push(obj);
    }
    for (const value of Object.values(obj)) visit(value);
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

function productMetaFromNode(
  product: Record<string, unknown>,
  pageUrl: string,
): ExtractedProductMeta {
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
  const imageUrls = collectImageUrls(product.image);
  const color =
    colorFromProductNode(product) ||
    guessPreferredColor(`${product.name ?? ""} ${product.description ?? ""}`, pageUrl);
  const size = guessPreferredSize(
    `${product.name ?? ""} ${product.description ?? ""} ${pageUrl}`,
  );

  return {
    name: typeof product.name === "string" ? product.name : null,
    description: typeof product.description === "string" ? product.description : null,
    imageUrl: imageUrls[0] ?? null,
    imageUrls,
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
    color,
    size,
    source: "json-ld",
  };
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
      let best: ExtractedProductMeta | null = null;
      for (const product of products) {
        const meta = productMetaFromNode(product, pageUrl);
        if (!meta.name && !meta.imageUrl && meta.price == null) continue;
        // Prefer a variant/product that actually has an offer price over bare ProductGroup.
        if (!best) {
          best = meta;
          continue;
        }
        const bestScore = (best.price != null ? 2 : 0) + (best.imageUrl ? 1 : 0);
        const nextScore = (meta.price != null ? 2 : 0) + (meta.imageUrl ? 1 : 0);
        if (nextScore > bestScore) best = meta;
      }
      if (best) return best;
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
  // Walmart / Target / PacSun (SFCC) / similar SPA pages embed prices in JSON blobs.
  const current =
    html.match(/"currentPrice"\s*:\s*\{\s*"price"\s*:\s*([\d.]+)/i) ||
    html.match(/"priceDisplay"\s*:\s*"\$([\d.]+)"/i) ||
    html.match(/"current_retail"\s*:\s*([\d.]+)/i) ||
    html.match(/"formatted_current_price"\s*:\s*"\$([\d.]+)"/i) ||
    // PacSun / Salesforce Commerce Cloud sale fields
    html.match(/"salesPrice"\s*:\s*([\d.]+)/i) ||
    html.match(/"salesPriceFormatted"\s*:\s*"\$([\d.]+)"/i) ||
    html.match(/"sales"\s*:\s*\{\s*"value"\s*:\s*([\d.]+)/i) ||
    html.match(/"priceBook"\s*:\s*"salePrice"[^}]{0,120}"usPrice"\s*:\s*([\d.]+)/i) ||
    html.match(/"usPrice"\s*:\s*([\d.]+)[^}]{0,80}"priceBook"\s*:\s*"salePrice"/i);
  const was =
    html.match(/"wasPrice"\s*:\s*\{\s*"price"\s*:\s*([\d.]+)/i) ||
    html.match(/"comparisonPrice"\s*:\s*\{\s*"price"\s*:\s*([\d.]+)/i) ||
    html.match(/"listPrice"\s*:\s*\{\s*"price"\s*:\s*([\d.]+)/i) ||
    html.match(/"reg_retail"\s*:\s*([\d.]+)/i) ||
    html.match(/"formatted_comparison_price"\s*:\s*"\$([\d.]+)"/i) ||
    html.match(/"regular_retail"\s*:\s*([\d.]+)/i) ||
    html.match(/"list"\s*:\s*\{\s*"value"\s*:\s*([\d.]+)/i) ||
    // PacSun JSON-LD / globalPrice is often the pre-discount amount next to salesPrice
    html.match(/"globalPrice"\s*:\s*"\$([\d.]+)"[^}]{0,160}"salesPrice"\s*:\s*[\d.]+/i) ||
    html.match(/"price"\s*:\s*([\d.]+)[^}]{0,120}"priceBook"\s*:\s*"salePrice"/i);
  let price = parsePrice(current?.[1] ?? null);
  let listPrice = parsePrice(was?.[1] ?? null);
  // If we only found a sale field and a higher sibling "price", treat that as list.
  if (price != null && listPrice == null) {
    const siblingList = html.match(
      new RegExp(
        `"price"\\s*:\\s*([\\d.]+)[^}]{0,160}"salesPrice"\\s*:\\s*${String(price).replace(".", "\\.")}`,
        "i",
      ),
    );
    listPrice = parsePrice(siblingList?.[1] ?? null);
  }
  if (listPrice != null && price != null && listPrice <= price) listPrice = null;
  return { price, listPrice };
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
    // PacSun / SFCC
    ".price .sales .value",
    ".product-price .sales .value",
    ".bfx-price-container .sales .value",
    "[itemprop='price']",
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
    ".price .list .value",
    ".product-price .list .value",
    ".bfx-price-container .list .value",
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
  const name =
    metaContent($, "og:title", "twitter:title") || $("title").first().text().trim() || null;
  const description =
    metaContent($, "og:description", "twitter:description", "description") || null;
  const imageUrl = metaContent($, "og:image", "twitter:image") || null;
  const color =
    metaContent($, "product:color", "og:color") ||
    guessPreferredColor(`${name ?? ""} ${description ?? ""}`, pageUrl);
  const size = guessPreferredSize(`${name ?? ""} ${description ?? ""} ${pageUrl}`);
  return {
    name,
    description,
    imageUrl,
    imageUrls: imageUrl ? [imageUrl] : [],
    price: parsePrice(priceAmount) ?? dom.price,
    listPrice: parsePrice(listAmount) ?? dom.listPrice,
    currency: metaContent($, "product:price:currency", "og:price:currency"),
    brand: metaContent($, "product:brand", "og:brand"),
    sku: metaContent($, "product:retailer_item_id", "product:sku"),
    gtin: metaContent($, "product:retailer_part_no", "product:gtin"),
    availability: metaContent($, "product:availability", "og:availability"),
    retailer: new URL(pageUrl).hostname.replace(/^www\./, ""),
    color,
    size,
    source: priceAmount || metaContent($, "og:title") ? "open-graph" : "meta",
  };
}

/**
 * Extract product metadata from untrusted HTML.
 * Never execute scripts; treat all content as data only.
 */
export function extractProductMetadata(html: string, pageUrl: string): ExtractedProductMeta {
  if (isBlockedProductHtml(html)) {
    return {
      name: null,
      description: null,
      imageUrl: null,
      imageUrls: [],
      price: null,
      listPrice: null,
      currency: null,
      brand: null,
      sku: null,
      gtin: null,
      availability: null,
      retailer: (() => {
        try {
          return new URL(pageUrl).hostname.replace(/^www\./, "");
        } catch {
          return null;
        }
      })(),
      color: guessPreferredColor(pageUrl, pageUrl),
      size: guessPreferredSize(pageUrl),
      source: "none",
    };
  }

  const jsonLd = fromJsonLd(html, pageUrl);
  const og = fromOpenGraph(html, pageUrl);
  const dom = fromDomHints(html);

  if (jsonLd?.name && (jsonLd.price != null || jsonLd.imageUrl)) {
    // Prefer live sale fields from page JSON (PacSun salesPrice) over JSON-LD list.
    let price = dom.price ?? og.price ?? jsonLd.price;
    let listPrice = jsonLd.listPrice ?? og.listPrice ?? dom.listPrice;
    if (
      jsonLd.price != null &&
      price != null &&
      jsonLd.price > price &&
      (listPrice == null || listPrice < jsonLd.price)
    ) {
      listPrice = jsonLd.price;
    }
    if (listPrice != null && price != null && listPrice <= price) listPrice = null;
    const imageUrls = [
      ...new Set([...(jsonLd.imageUrls ?? []), ...(og.imageUrls ?? [])].filter(Boolean)),
    ];
    return {
      ...jsonLd,
      price,
      listPrice,
      description: jsonLd.description ?? og.description,
      imageUrl: jsonLd.imageUrl ?? og.imageUrl,
      imageUrls,
      brand: jsonLd.brand ?? og.brand,
      currency: jsonLd.currency ?? og.currency,
      color: jsonLd.color ?? og.color,
      size: jsonLd.size ?? og.size,
    };
  }

  if (jsonLd) {
    const price = jsonLd.price ?? og.price ?? dom.price;
    let listPrice = jsonLd.listPrice ?? og.listPrice ?? dom.listPrice;
    if (listPrice != null && price != null && listPrice <= price) listPrice = null;
    const imageUrls = [
      ...new Set([...(jsonLd.imageUrls ?? []), ...(og.imageUrls ?? [])].filter(Boolean)),
    ];
    return {
      name: jsonLd.name ?? og.name,
      description: jsonLd.description ?? og.description,
      imageUrl: jsonLd.imageUrl ?? og.imageUrl,
      imageUrls,
      price,
      listPrice,
      currency: jsonLd.currency ?? og.currency,
      brand: jsonLd.brand ?? og.brand,
      sku: jsonLd.sku ?? og.sku,
      gtin: jsonLd.gtin ?? og.gtin,
      availability: jsonLd.availability ?? og.availability,
      retailer: jsonLd.retailer ?? og.retailer,
      color: jsonLd.color ?? og.color,
      size: jsonLd.size ?? og.size,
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
