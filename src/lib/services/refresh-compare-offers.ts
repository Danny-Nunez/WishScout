import { findOffersForProduct, lookupLivePriceForProduct } from "@/lib/ai/operations";
import { getRepositories } from "@/lib/repositories";
import { newId, nowIso, type CatalogProduct } from "@/lib/schemas/collections";
import { sanitizeText, sanitizeUrl } from "@/lib/security/sanitize";
import { retailerFromUrl } from "@/lib/url/retailer-from-url";

export type CompareOffersRefresh = {
  productId: string;
  ok: boolean;
  offerCount: number;
  retailers: string[];
  salePrice: number | null;
  listPrice: number | null;
  error?: string;
};

function sameRetailerUrl(a: string, b: string): boolean {
  try {
    const left = new URL(a);
    const right = new URL(b);
    return (
      left.hostname.replace(/^www\./, "") === right.hostname.replace(/^www\./, "") &&
      left.pathname.replace(/\/$/, "") === right.pathname.replace(/\/$/, "")
    );
  } catch {
    return a === b;
  }
}

type DraftOffer = {
  retailer: string;
  price: number;
  shipping: number | null;
  url: string;
  inStock: boolean | null;
  condition: "new" | "used" | "refurbished" | "unknown";
  matchConfidence: "high" | "medium" | "low" | "unverified";
  notes: string | null;
};

/**
 * Refresh multi-retailer compare-price offers for a product.
 * Always keeps the original source retailer when sourceUrl is set,
 * and preserves sale-vs-list pricing for the public card.
 */
export async function refreshCompareOffers(
  product: CatalogProduct,
): Promise<CompareOffersRefresh> {
  const repos = getRepositories();
  const stamp = nowIso();
  const sourceUrl = sanitizeUrl(product.sourceUrl);

  try {
    const [live, found] = await Promise.all([
      lookupLivePriceForProduct({
        name: product.name,
        brand: product.brand,
        originalPrice: product.originalPrice,
        sourceUrl: product.sourceUrl,
      }),
      findOffersForProduct({
        name: product.name,
        brand: product.brand,
        modelNumber: product.modelNumber,
        upc: product.upc,
        sourceUrl: product.sourceUrl,
      }),
    ]);

    const drafts: DraftOffer[] = [];

    for (const offer of found.offers) {
      const url = sanitizeUrl(offer.url);
      if (!url || offer.price == null || offer.price <= 0) continue;
      drafts.push({
        retailer: sanitizeText(offer.retailer, 80) || retailerFromUrl(url),
        price: offer.price,
        shipping: offer.shipping,
        url,
        inStock: offer.inStock,
        condition: offer.condition,
        matchConfidence: offer.matchConfidence,
        notes: offer.notes ? sanitizeText(offer.notes, 300) : null,
      });
    }

    let listPrice =
      live.listPrice != null && live.listPrice > 0 ? live.listPrice : product.originalPrice;
    let sourceSale =
      live.salePrice != null && live.salePrice > 0 ? live.salePrice : null;
    if (listPrice != null && sourceSale != null && listPrice <= sourceSale) {
      // Live "list" wasn't higher — keep known original if it still beats sale.
      if (product.originalPrice != null && product.originalPrice > sourceSale) {
        listPrice = product.originalPrice;
      } else {
        listPrice = null;
      }
    }

    if (sourceUrl) {
      const sourceRetailer = retailerFromUrl(sourceUrl, product.brand || "Online retailer");
      const sourcePrice =
        sourceSale ??
        (product.originalPrice != null && product.originalPrice > 0
          ? product.originalPrice
          : null);
      const existingIdx = drafts.findIndex((d) => sameRetailerUrl(d.url, sourceUrl));
      if (sourcePrice != null) {
        const sourceDraft: DraftOffer = {
          retailer: sourceRetailer,
          price: sourcePrice,
          shipping: null,
          url: sourceUrl,
          inStock: live.inStock,
          condition: "new",
          matchConfidence: "high",
          notes:
            live.notes?.trim() ||
            (listPrice != null && sourcePrice < listPrice
              ? `On sale today — was ${listPrice.toFixed(2)}`
              : "Original source retailer"),
        };
        if (existingIdx >= 0) {
          // Keep the lower verified price for the same source URL.
          if (sourceDraft.price <= drafts[existingIdx].price) {
            drafts[existingIdx] = sourceDraft;
          }
        } else {
          drafts.unshift(sourceDraft);
        }
      }
    }

    // Dedupe by URL, keep lowest price for same URL.
    const byUrl = new Map<string, DraftOffer>();
    for (const draft of drafts) {
      const key = draft.url;
      const prev = byUrl.get(key);
      if (!prev || draft.price < prev.price) byUrl.set(key, draft);
    }
    const unique = [...byUrl.values()].filter((d) => d.price > 0);
    if (unique.length === 0) {
      return {
        productId: product.id,
        ok: false,
        offerCount: 0,
        retailers: [],
        salePrice: null,
        listPrice: product.originalPrice,
        error: "No verified retailer offers",
      };
    }

    unique.sort((a, b) => {
      const aTotal = a.price + (a.shipping ?? 0);
      const bTotal = b.price + (b.shipping ?? 0);
      return aTotal - bTotal;
    });

    const bestSale = unique[0]?.price ?? null;
    const nextOriginal =
      listPrice != null && bestSale != null && listPrice > bestSale
        ? listPrice
        : product.originalPrice != null && bestSale != null && product.originalPrice > bestSale
          ? product.originalPrice
          : (product.originalPrice ?? listPrice ?? bestSale);

    const existing = (await repos.productOffers.list()).filter(
      (o) => o.productId === product.id,
    );
    for (const offer of existing) {
      await repos.productOffers.delete(offer.id);
    }

    for (const [index, offer] of unique.entries()) {
      const record = {
        id: newId(),
        productId: product.id,
        retailer: offer.retailer,
        price: offer.price,
        shipping: offer.shipping,
        currency: "USD" as const,
        url: offer.url,
        inStock: offer.inStock,
        condition: offer.condition,
        matchConfidence: offer.matchConfidence,
        notes: offer.notes,
        isPreferred: index === 0,
        approved: true,
        retrievedAt: stamp,
        createdAt: stamp,
        updatedAt: stamp,
      };
      await repos.productOffers.upsert(record);
      await repos.priceHistory.upsert({
        id: newId(),
        productId: product.id,
        offerId: record.id,
        retailer: record.retailer,
        price: record.price,
        shipping: record.shipping,
        currency: "USD",
        url: record.url,
        observedAt: stamp,
        source: "ai-refresh",
      });
    }

    await repos.products.upsert({
      ...product,
      originalPrice: nextOriginal ?? product.originalPrice,
      lastCheckedAt: stamp,
      updatedAt: stamp,
    });

    return {
      productId: product.id,
      ok: true,
      offerCount: unique.length,
      retailers: unique.map((o) => o.retailer),
      salePrice: bestSale,
      listPrice: nextOriginal ?? null,
    };
  } catch (error) {
    return {
      productId: product.id,
      ok: false,
      offerCount: 0,
      retailers: [],
      salePrice: null,
      listPrice: null,
      error: error instanceof Error ? error.message : "Compare offers refresh failed",
    };
  }
}
