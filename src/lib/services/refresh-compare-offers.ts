import { findOffersForProduct, lookupLivePriceForProduct } from "@/lib/ai/operations";
import { inferOfferCondition, isQualifyingNewOffer } from "@/lib/pricing/condition";
import { getRepositories } from "@/lib/repositories";
import { newId, nowIso, type CatalogProduct } from "@/lib/schemas/collections";
import { sanitizeText, sanitizeUrl } from "@/lib/security/sanitize";
import { comparePrices, hasSovrnSecretKey } from "@/lib/sovrn";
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

function retailerHost(rawUrl: string): string | null {
  try {
    // Prefer merchant host even if an affiliate wrapper slipped in.
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "sovrn.co" || host.endsWith(".sovrn.co") || host === "redirect.viglink.com") {
      const dest =
        parsed.searchParams.get("u") ||
        parsed.searchParams.get("out") ||
        parsed.searchParams.get("url");
      if (dest) {
        const decoded = decodeURIComponent(dest);
        if (decoded.startsWith("http")) {
          return new URL(decoded).hostname.toLowerCase().replace(/^www\./, "");
        }
      }
    }
    return host;
  } catch {
    return null;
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

async function variantPrefsForProduct(productId: string): Promise<{
  preferredColor: string | null;
  preferredSize: string | null;
  preferredVariation: string | null;
}> {
  const items = (await getRepositories().wishlistItems.list()).filter(
    (item) => item.productId === productId,
  );
  const withColor = items.find((item) => item.preferredColor?.trim());
  const withSize = items.find((item) => item.preferredSize?.trim());
  const withVariation = items.find((item) => item.preferredVariation?.trim());
  return {
    preferredColor: withColor?.preferredColor?.trim() || null,
    preferredSize: withSize?.preferredSize?.trim() || null,
    preferredVariation: withVariation?.preferredVariation?.trim() || null,
  };
}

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
  const prefs = await variantPrefsForProduct(product.id);

  try {
    // Sovrn Price Comparisons first (plainlink preferred) when secret is configured.
    const sovrnOffers: DraftOffer[] = [];
    if (hasSovrnSecretKey()) {
      const compared = await comparePrices({
        plainlink: sourceUrl || undefined,
        barcode: product.upc || undefined,
        searchKeywords: sourceUrl
          ? undefined
          : [product.brand, product.name].filter(Boolean).join(" ") || undefined,
        limit: 8,
        market: "usd_en",
      });
      if (compared.error) {
        console.warn("[refresh-compare-offers.sovrn]", compared.error);
      }
      for (const offer of compared.offers) {
        const url = sanitizeUrl(offer.url);
        if (!url || offer.price <= 0) continue;
        const notes = "Sovrn price comparison";
        const condition = inferOfferCondition({
          condition: offer.condition ?? "new",
          notes,
          url,
        });
        if (!isQualifyingNewOffer({ condition, notes, url })) continue;
        sovrnOffers.push({
          retailer: sanitizeText(offer.retailer, 80) || retailerFromUrl(url),
          price: offer.price,
          shipping: offer.shipping,
          url,
          inStock: offer.inStock,
          condition,
          matchConfidence: "medium",
          notes,
        });
      }
    }

    const [live, found] = await Promise.all([
      lookupLivePriceForProduct({
        name: product.name,
        brand: product.brand,
        preferredColor: prefs.preferredColor,
        preferredSize: prefs.preferredSize,
        preferredVariation: prefs.preferredVariation,
        originalPrice: product.originalPrice,
        sourceUrl: product.sourceUrl,
      }),
      findOffersForProduct({
        name: product.name,
        brand: product.brand,
        modelNumber: product.modelNumber,
        upc: product.upc,
        preferredColor: prefs.preferredColor,
        preferredSize: prefs.preferredSize,
        preferredVariation: prefs.preferredVariation,
        sourceUrl: product.sourceUrl,
      }),
    ]);

    const drafts: DraftOffer[] = [...sovrnOffers];

    for (const offer of found.offers) {
      const url = sanitizeUrl(offer.url);
      if (!url || offer.price == null || offer.price <= 0) continue;
      const notes = offer.notes ? sanitizeText(offer.notes, 300) : null;
      const condition = inferOfferCondition({
        condition: offer.condition,
        notes,
        url,
      });
      // Used / open-box / refurbished never qualify for wishlist pricing.
      if (!isQualifyingNewOffer({ condition, notes, url })) continue;
      drafts.push({
        retailer: sanitizeText(offer.retailer, 80) || retailerFromUrl(url),
        price: offer.price,
        shipping: offer.shipping,
        url,
        inStock: offer.inStock,
        condition,
        matchConfidence: offer.matchConfidence,
        notes,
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

    const sourceHost = sourceUrl ? retailerHost(sourceUrl) : null;
    if (sourceHost) {
      // If offer search found a cheaper live sale on the same retailer host
      // (common when AI live-ping returns the "was" price), prefer that sale.
      const sameHostSales = drafts
        .filter((d) => retailerHost(d.url) === sourceHost)
        .map((d) => d.price);
      if (sameHostSales.length > 0) {
        const bestHostSale = Math.min(...sameHostSales);
        if (sourceSale == null || bestHostSale < sourceSale) {
          sourceSale = bestHostSale;
        }
      }
    }

    if (sourceUrl) {
      const sourceRetailer = retailerFromUrl(sourceUrl, product.brand || "Online retailer");
      const sourcePrice =
        sourceSale ??
        (product.originalPrice != null && product.originalPrice > 0
          ? product.originalPrice
          : null);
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
        const existingIdx = drafts.findIndex(
          (d) =>
            sameRetailerUrl(d.url, sourceUrl) ||
            (sourceHost != null && retailerHost(d.url) === sourceHost),
        );
        if (existingIdx >= 0) {
          // Keep the lower verified price for the same source retailer.
          if (sourceDraft.price <= drafts[existingIdx].price) {
            drafts[existingIdx] = {
              ...sourceDraft,
              url: drafts[existingIdx].url || sourceDraft.url,
            };
          } else {
            drafts[existingIdx] = {
              ...drafts[existingIdx],
              retailer: sourceRetailer,
              notes: drafts[existingIdx].notes || sourceDraft.notes,
            };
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
    // Also collapse same-host duplicates to the cheapest offer (Dick's path variants).
    const byHost = new Map<string, DraftOffer>();
    for (const draft of byUrl.values()) {
      const host = retailerHost(draft.url) ?? draft.url;
      const prev = byHost.get(host);
      if (!prev || draft.price < prev.price) byHost.set(host, draft);
    }
    const unique = [...byHost.values()].filter(
      (d) => d.price > 0 && isQualifyingNewOffer(d),
    );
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

    for (const offer of unique) {
      const isSource =
        sourceHost != null && retailerHost(offer.url) === sourceHost;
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
        // Prefer the wishlist source retailer so Dick's/etc. sale stays primary.
        isPreferred: isSource || (sourceHost == null && offer === unique[0]),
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

    // If multiple got isPreferred, keep only the source (or cheapest) flagged.
    if (sourceHost) {
      const saved = (await repos.productOffers.list()).filter(
        (o) => o.productId === product.id,
      );
      const preferred = saved.find((o) => retailerHost(o.url) === sourceHost) ?? saved[0];
      for (const offer of saved) {
        const shouldPrefer = preferred != null && offer.id === preferred.id;
        if (offer.isPreferred !== shouldPrefer) {
          await repos.productOffers.upsert({
            ...offer,
            isPreferred: shouldPrefer,
            updatedAt: stamp,
          });
        }
      }
    }

    await repos.products.upsert({
      ...product,
      originalPrice: nextOriginal ?? product.originalPrice,
      lastCheckedAt: stamp,
      updatedAt: stamp,
    });

    const sourceOffer = sourceHost
      ? unique.find((o) => retailerHost(o.url) === sourceHost)
      : null;

    return {
      productId: product.id,
      ok: true,
      offerCount: unique.length,
      retailers: unique.map((o) => o.retailer),
      salePrice: sourceOffer?.price ?? bestSale,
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
