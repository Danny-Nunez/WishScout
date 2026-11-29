import { getRepositories } from "@/lib/repositories";
import { ProductsPanel } from "@/components/admin/products/ProductsPanel";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const repos = getRepositories();
  const products = [...(await repos.products.list())].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
  const preferredSizes: Record<string, string | null> = {};
  for (const item of await repos.wishlistItems.list()) {
    preferredSizes[item.productId] = item.preferredSize ?? null;
  }
  return (
    <ProductsPanel initialProducts={products} initialPreferredSizes={preferredSizes} />
  );
}
