import { getRepositories } from "@/lib/repositories";
import {
  newId,
  nowIso,
  type CatalogProduct,
  type ProductOfferRecord,
  type RecommendationItem,
} from "@/lib/schemas/collections";
import { CategorySchema } from "@/lib/schemas/wishlist";
import {
  addProductToWishlist,
  resolveActiveWishlist,
} from "@/lib/services/wishlist";
import { downloadProductImage } from "@/lib/ai/images";
import { sanitizeUrl } from "@/lib/security/sanitize";
import { retailerFromUrl } from "@/lib/url/retailer-from-url";

export async function addRecommendationToWishlist(params: {
  runId: string;
  recommendationId: string;
  wishlistId?: string;
}): Promise<{ product: CatalogProduct; itemId: string }> {
  const repos = getRepositories();
  const run = await repos.recommendations.getById(params.runId);
  if (!run) throw new Error("Recommendation run not found");

  const item = run.items.find((r) => r.id === params.recommendationId);
  if (!item) throw new Error("Recommendation not found");

  const wishlist = await resolveActiveWishlist(params.wishlistId);
  const stamp = nowIso();
  const productId = newId();

  let imageUrl = item.imageUrl;
  if (imageUrl && imageUrl.startsWith("http")) {
    imageUrl = (await downloadProductImage(imageUrl, productId)) ?? imageUrl;
  }

  const product: CatalogProduct = {
    id: productId,
    name: item.name,
    description: item.description ?? "",
    imageUrl: imageUrl ?? null,
    category: item.category ?? "Other",
    brand: item.brand,
    modelNumber: item.model,
    upc: null,
    originalPrice: item.advertisedPrice,
    sourceUrl: sanitizeUrl(item.productUrl),
    recommendedAgeMin: item.recommendedAgeMin,
    recommendedAgeMax: item.recommendedAgeMax,
    interests: item.interests,
    isDemo: false,
    approved: true,
    lastCheckedAt: stamp,
    createdAt: stamp,
    updatedAt: stamp,
  };

  const offers: Omit<
    ProductOfferRecord,
    "id" | "productId" | "createdAt" | "updatedAt"
  >[] = [];

  const offerUrl = sanitizeUrl(item.productUrl);
  if (offerUrl && item.advertisedPrice != null) {
    offers.push({
      retailer:
        item.retailer ||
        retailerFromUrl(offerUrl, item.brand || "Online retailer"),
      price: item.advertisedPrice,
      shipping: null,
      currency: "USD",
      url: offerUrl,
      inStock: null,
      condition: "new",
      matchConfidence: item.suggestionKind === "evidence_backed" ? "medium" : "unverified",
      notes: "Added from AI gift discovery",
      isPreferred: true,
      approved: true,
      retrievedAt: stamp,
    });
  } else if (offerUrl) {
    offers.push({
      retailer:
        item.retailer ||
        retailerFromUrl(offerUrl, item.brand || "Online retailer"),
      price: null,
      shipping: null,
      currency: "USD",
      url: offerUrl,
      inStock: null,
      condition: "new",
      matchConfidence: "unverified",
      notes: "Added from AI gift discovery (price unavailable)",
      isPreferred: true,
      approved: true,
      retrievedAt: stamp,
    });
  }

  const sizeHint =
    item.category === "Shoes" ||
    /shoe|sneaker|boot|sandal|clog|ugg|footwear/i.test(`${item.name} ${item.category ?? ""}`)
      ? run.query.shoeSize
      : item.category === "Clothing"
        ? run.query.clothingSize
        : run.query.clothingSize || run.query.shoeSize;

  const view = await addProductToWishlist({
    wishlistId: wishlist.id,
    product,
    offers,
    priority: "high",
    preferredSize: sizeHint ?? null,
  });

  // Ensure category exists
  if (product.category && CategorySchema.options.includes(product.category)) {
    const cats = await repos.categories.list();
    if (!cats.some((c) => c.name === product.category)) {
      await repos.categories.upsert({
        id: newId(),
        name: product.category,
        description: null,
        createdAt: stamp,
        updatedAt: stamp,
      });
    }
  }

  const updatedItems: RecommendationItem[] = run.items.map((r) =>
    r.id === item.id
      ? { ...r, status: "added", linkedProductId: product.id }
      : r,
  );
  await repos.recommendations.upsert({
    ...run,
    items: updatedItems,
    updatedAt: stamp,
  });

  if (offers[0]?.price != null) {
    await repos.priceHistory.upsert({
      id: newId(),
      productId: product.id,
      offerId: null,
      retailer: offers[0].retailer,
      price: offers[0].price,
      shipping: offers[0].shipping,
      currency: "USD",
      url: offers[0].url,
      observedAt: stamp,
      source: "discovery",
    });
  }

  return { product, itemId: view.item.id };
}

/** @deprecated Use addRecommendationToWishlist */
export const addRecommendationToJulietList = addRecommendationToWishlist;

export async function setRecommendationStatus(params: {
  runId: string;
  recommendationId: string;
  status: "approved" | "rejected" | "pending";
}): Promise<RecommendationItem> {
  const repos = getRepositories();
  const run = await repos.recommendations.getById(params.runId);
  if (!run) throw new Error("Recommendation run not found");
  const item = run.items.find((r) => r.id === params.recommendationId);
  if (!item) throw new Error("Recommendation not found");
  const next = { ...item, status: params.status };
  await repos.recommendations.upsert({
    ...run,
    items: run.items.map((r) => (r.id === item.id ? next : r)),
    updatedAt: nowIso(),
  });
  return next;
}
