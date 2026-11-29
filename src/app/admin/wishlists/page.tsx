import { getPrimaryWishlist, listWishlistViews } from "@/lib/services/wishlist";
import { WishlistManager } from "@/components/admin/wishlists/WishlistManager";

export const dynamic = "force-dynamic";

export default async function WishlistsPage() {
  const wishlist = await getPrimaryWishlist();
  const items = await listWishlistViews(wishlist.id);
  return <WishlistManager initialItems={items} title={wishlist.title} />;
}
