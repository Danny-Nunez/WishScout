import type { Product, RetailerOffer } from "@/lib/schemas/wishlist";

export function offerTotal(offer: RetailerOffer): number | null {
  if (offer.price == null) return null;
  return Math.round((offer.price + (offer.shipping ?? 0)) * 100) / 100;
}

export function sortOffersByPrice(offers: RetailerOffer[]): RetailerOffer[] {
  return [...offers].sort((a, b) => {
    const at = offerTotal(a);
    const bt = offerTotal(b);
    if (at == null && bt == null) return 0;
    if (at == null) return 1;
    if (bt == null) return -1;
    return at - bt;
  });
}

export function computeLowestPrice(product: Product): number | null {
  const totals = sortOffersByPrice(product.offers)
    .filter((o) => o.condition === "new")
    .map(offerTotal)
    .filter((n): n is number => n != null);
  return totals.length ? Math.min(...totals) : null;
}

export function computeSavings(product: Product): number | null {
  const lowest = computeLowestPrice(product);
  if (product.originalPrice == null || lowest == null) return null;
  const savings = product.originalPrice - lowest;
  return savings > 0 ? Math.round(savings * 100) / 100 : null;
}

export function formatUsd(amount: number | null | undefined): string {
  if (amount == null || Number.isNaN(amount)) return "Price unavailable";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}
