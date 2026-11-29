import type { Product } from "@/lib/schemas/wishlist";
import { computeLowestPrice } from "@/lib/pricing/calculate";

const PRIORITY_RANK: Record<Product["priority"], number> = {
  top: 0,
  high: 1,
  medium: 2,
  low: 3,
};

export type SortMode = "priority" | "price-asc" | "price-desc" | "name" | "displayOrder";

export function sortProducts(products: Product[], mode: SortMode): Product[] {
  const copy = [...products];
  switch (mode) {
    case "price-asc":
      return copy.sort((a, b) => {
        const ap = computeLowestPrice(a) ?? Number.POSITIVE_INFINITY;
        const bp = computeLowestPrice(b) ?? Number.POSITIVE_INFINITY;
        return ap - bp;
      });
    case "price-desc":
      return copy.sort((a, b) => {
        const ap = computeLowestPrice(a) ?? Number.NEGATIVE_INFINITY;
        const bp = computeLowestPrice(b) ?? Number.NEGATIVE_INFINITY;
        return bp - ap;
      });
    case "name":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case "priority":
      return copy.sort((a, b) => {
        const topDiff = Number(b.isTopWish) - Number(a.isTopWish);
        if (topDiff !== 0) return topDiff;
        return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
      });
    case "displayOrder":
    default:
      return copy.sort((a, b) => a.displayOrder - b.displayOrder);
  }
}

export function filterProducts(
  products: Product[],
  options: {
    category?: string | "all";
    minPrice?: number | null;
    maxPrice?: number | null;
  },
): Product[] {
  return products.filter((product) => {
    if (options.category && options.category !== "all" && product.category !== options.category) {
      return false;
    }
    const price = computeLowestPrice(product) ?? product.originalPrice;
    if (options.minPrice != null && (price == null || price < options.minPrice)) return false;
    if (options.maxPrice != null && (price == null || price > options.maxPrice)) return false;
    return true;
  });
}
