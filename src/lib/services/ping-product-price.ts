import { findOffersForProduct, lookupLivePriceForProduct } from "@/lib/ai/operations";
import { inferOfferCondition, isQualifyingNewOffer } from "@/lib/pricing/condition";
import { getRepositories } from "@/lib/repositories";
import { newId, nowIso, type CatalogProduct } from "@/lib/schemas/collections";
import { sanitizeText, sanitizeUrl } from "@/lib/security/sanitize";
import { extractProductMetadata } from "@/lib/url/extract-metadata";
import { safeFetchText } from "@/lib/url/fetch-safe";
import { retailerFromUrl } from "@/lib/url/retailer-from-url";
import { fetchTargetLivePrice, targetTcinFromUrl } from "@/lib/url/target-price";

export type LivePricePing = {
  productId: string;
  ok: boolean;
  salePrice: number | null;
  listPrice: number | null;
  retailer: string | null;
  source: "page" | "ai-refresh" | "none";
  error?: string;
};

async function persistLiveOffer(params: {
  product: CatalogProduct;
  salePrice: number | null;
  listPrice: number | null;
  retailer: string;
  offerUrl: string;
  inStock: boolean | null;
  notes: string;
  source: "live-ping" | "ai-refresh";
  stamp: string;
}): Promise<LivePricePing> {
  const { product, salePrice, listPrice: rawList, retailer, offerUrl, inStock, notes, source, stamp } =
    params;
  const repos = getRepositories();

  let listPrice = rawList;
  if (listPrice == null && product.originalPrice != null && salePrice != null) {
    if (product.originalPrice > salePrice) listPrice = product.originalPrice;
  }
  if (listPrice != null && salePrice != null && listPrice <= salePrice) {
    listPrice = null;
  }
  if (salePrice == null && listPrice == null) {
    return {
      productId: product.id,
      ok: false,
      salePrice: null,
      listPrice: null,
      retailer: null,
      source: "none",
      error: "No price found",
    };
  }

  const existing = (await repos.productOffers.list()).filter((o) => o.productId === product.id);
  const preferred =
    existing.find((o) => o.isPreferred) ??
    existing.find((o) => sanitizeUrl(o.url) === offerUrl) ??
    existing[0] ??
    null;

  const offerId = preferred?.id ?? newId();
  await repos.productOffers.upsert({
    id: offerId,
    productId: product.id,
    retailer,
    price: salePrice ?? listPrice,
    shipping: preferred?.shipping ?? null,
    currency: "USD",
    url: offerUrl,
    inStock,
    condition: "new",
    matchConfidence: "high",
    notes,
    isPreferred: true,
    approved: true,
    retrievedAt: stamp,
    createdAt: preferred?.createdAt ?? stamp,
    updatedAt: stamp,
  });

  for (const offer of existing) {
    if (offer.id === offerId) continue;
    if (offer.isPreferred) {
      await repos.productOffers.upsert({
        ...offer,
        isPreferred: false,
        updatedAt: stamp,
      });
    }
  }

  await repos.priceHistory.upsert({
    id: newId(),
    productId: product.id,
    offerId,
    retailer,
    price: salePrice ?? listPrice,
    shipping: null,
    currency: "USD",
    url: offerUrl,
    observedAt: stamp,
    source,
  });

  const nextOriginal =
    listPrice != null
      ? listPrice
      : product.originalPrice != null && salePrice != null && product.originalPrice > salePrice
        ? product.originalPrice
        : (product.originalPrice ?? salePrice);

  await repos.products.upsert({
    ...product,
    originalPrice: nextOriginal ?? product.originalPrice,
    lastCheckedAt: stamp,
    updatedAt: stamp,
  });

  return {
    productId: product.id,
    ok: true,
    salePrice: salePrice ?? listPrice,
    listPrice: nextOriginal ?? null,
    retailer,
    source: source === "live-ping" ? "page" : "ai-refresh",
  };
}

/**
 * Ping a product's source URL for today's sale + list price.
 * Falls back to AI offer search when the page cannot be read.
 */
export async function pingProductLivePrice(
  product: CatalogProduct,
  options?: { allowAiFallback?: boolean },
): Promise<LivePricePing> {
  const allowAiFallback = options?.allowAiFallback ?? true;
  const repos = getRepositories();
  const stamp = nowIso();
  const sourceUrl = sanitizeUrl(product.sourceUrl);

  if (sourceUrl) {
    try {
      // Target PDPs are SPA shells — HTML has no price. Use RedSky for sale/list.
      if (targetTcinFromUrl(sourceUrl)) {
        try {
          const target = await fetchTargetLivePrice(sourceUrl);
          if (target && (target.salePrice != null || target.listPrice != null)) {
            return await persistLiveOffer({
              product,
              salePrice: target.salePrice,
              listPrice: target.listPrice,
              retailer: "Target",
              offerUrl: sourceUrl,
              inStock: true,
              notes:
                target.listPrice != null &&
                target.salePrice != null &&
                target.listPrice > target.salePrice
                  ? `Target sale — was ${target.listPrice.toFixed(2)}`
                  : "Live Target price from RedSky",
              source: "live-ping",
              stamp,
            });
          }
        } catch {
          // Fall through to HTML / AI paths.
        }
      }

      const fetched = await safeFetchText(sourceUrl);
      const meta = extractProductMetadata(fetched.body, fetched.finalUrl);
      const salePrice = meta.price;
      let listPrice = meta.listPrice;
      if (listPrice == null && product.originalPrice != null && salePrice != null) {
        if (product.originalPrice > salePrice) listPrice = product.originalPrice;
      }
      if (listPrice != null && salePrice != null && listPrice <= salePrice) {
        listPrice = null;
      }

      if (salePrice == null && listPrice == null) {
        throw new Error("No price found on product page");
      }

      const retailer = retailerFromUrl(
        fetched.finalUrl,
        meta.brand || meta.retailer || "Online retailer",
      );
      const offerUrl = sanitizeUrl(fetched.finalUrl) || sourceUrl;

      return await persistLiveOffer({
        product,
        salePrice,
        listPrice,
        retailer,
        offerUrl,
        inStock: meta.availability?.toLowerCase().includes("outofstock") ? false : true,
        notes:
          listPrice != null && salePrice != null && listPrice > salePrice
            ? `On sale today — was ${listPrice.toFixed(2)}`
            : "Live price ping from product page",
        source: "live-ping",
        stamp,
      });
    } catch (error) {
      if (!allowAiFallback) {
        return {
          productId: product.id,
          ok: false,
          salePrice: null,
          listPrice: null,
          retailer: null,
          source: "none",
          error: error instanceof Error ? error.message : "Page price ping failed",
        };
      }
      // fall through to AI (common for bot-challenged retailers like Abercrombie)
    }
  }

  if (!allowAiFallback) {
    return {
      productId: product.id,
      ok: false,
      salePrice: null,
      listPrice: null,
      retailer: null,
      source: "none",
      error: "No source URL to ping",
    };
  }

  try {
    // Prefer a focused live-price lookup for the known source URL (sale + was).
    const live = await lookupLivePriceForProduct({
      name: product.name,
      brand: product.brand,
      originalPrice: product.originalPrice,
      sourceUrl: product.sourceUrl,
    });

    let salePrice = live.salePrice;
    let listPrice = live.listPrice;
    if (salePrice != null && salePrice <= 0) salePrice = null;
    if (listPrice != null && listPrice <= 0) listPrice = null;
    if (listPrice != null && salePrice != null && listPrice <= salePrice) listPrice = null;

    if (salePrice != null || listPrice != null) {
      const offerUrl =
        sanitizeUrl(live.url) || sourceUrl || sanitizeUrl(product.sourceUrl) || "";
      if (!offerUrl) {
        throw new Error("Live price found but no usable product URL");
      }
      const retailer =
        sanitizeText(live.retailer ?? "", 80) ||
        retailerFromUrl(offerUrl, product.brand || "Online retailer");
      return await persistLiveOffer({
        product,
        salePrice,
        listPrice,
        retailer,
        offerUrl,
        inStock: live.inStock,
        notes:
          live.notes?.trim() ||
          (listPrice != null && salePrice != null && listPrice > salePrice
            ? `On sale today — was ${listPrice.toFixed(2)}`
            : "Live price via AI web lookup"),
        source: "ai-refresh",
        stamp,
      });
    }

    const found = await findOffersForProduct({
      name: product.name,
      brand: product.brand,
      modelNumber: product.modelNumber,
      upc: product.upc,
      sourceUrl: product.sourceUrl,
    });

    const usable = found.offers
      .map((offer) => {
        const url = sanitizeUrl(offer.url);
        if (!url || offer.price == null) return null;
        const notes = offer.notes ? sanitizeText(offer.notes, 300) : null;
        const condition = inferOfferCondition({
          condition: offer.condition,
          notes,
          url,
        });
        if (!isQualifyingNewOffer({ condition, notes, url })) return null;
        return { ...offer, url, notes, condition };
      })
      .filter((offer): offer is NonNullable<typeof offer> => Boolean(offer));
    if (usable.length === 0) {
      await repos.products.upsert({
        ...product,
        lastCheckedAt: stamp,
        updatedAt: stamp,
      });
      return {
        productId: product.id,
        ok: false,
        salePrice: null,
        listPrice: product.originalPrice,
        retailer: null,
        source: "none",
        error: "No verified offers",
      };
    }

    const existing = (await repos.productOffers.list()).filter(
      (o) => o.productId === product.id,
    );
    for (const offer of existing) {
      await repos.productOffers.delete(offer.id);
    }

    let bestSale: number | null = null;
    for (const [index, offer] of usable.entries()) {
      const url = offer.url;
      const record = {
        id: newId(),
        productId: product.id,
        retailer: sanitizeText(offer.retailer, 80) || retailerFromUrl(url),
        price: offer.price,
        shipping: offer.shipping,
        currency: "USD" as const,
        url,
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
      if (bestSale == null || (record.price != null && record.price < bestSale)) {
        bestSale = record.price;
      }
    }

    await repos.products.upsert({
      ...product,
      lastCheckedAt: stamp,
      updatedAt: stamp,
    });

    return {
      productId: product.id,
      ok: true,
      salePrice: bestSale,
      listPrice: product.originalPrice,
      retailer: null,
      source: "ai-refresh",
    };
  } catch (error) {
    return {
      productId: product.id,
      ok: false,
      salePrice: null,
      listPrice: null,
      retailer: null,
      source: "none",
      error: error instanceof Error ? error.message : "Price refresh failed",
    };
  }
}
