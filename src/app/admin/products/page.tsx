import { getRepositories } from "@/lib/repositories";
import { ProductsPanel } from "@/components/admin/products/ProductsPanel";
import { resolveActiveWishlist } from "@/lib/services/wishlist";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const repos = getRepositories();
  const wishlist = await resolveActiveWishlist();
  const products = [...(await repos.products.list())].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
  const preferredSizes: Record<string, string | null> = {};
  const preferredColors: Record<string, string | null> = {};
  for (const item of await repos.wishlistItems.list()) {
    if (item.wishlistId !== wishlist.id) continue;
    preferredSizes[item.productId] = item.preferredSize ?? null;
    preferredColors[item.productId] = item.preferredColor ?? null;
  }
  return (
    <ProductsPanel
      initialProducts={products}
      initialPreferredSizes={preferredSizes}
      initialPreferredColors={preferredColors}
    />
  );
}
