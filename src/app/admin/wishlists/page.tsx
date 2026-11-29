import {
  listWishlistsWithProfiles,
  listWishlistViews,
  resolveActiveWishlist,
} from "@/lib/services/wishlist";
import { WishlistManager } from "@/components/admin/wishlists/WishlistManager";

export const dynamic = "force-dynamic";

export default async function WishlistsPage() {
  const wishlist = await resolveActiveWishlist();
  const items = await listWishlistViews(wishlist.id);
  const lists = await listWishlistsWithProfiles();
  return (
    <WishlistManager
      initialItems={items}
      title={wishlist.title}
      wishlistId={wishlist.id}
      slug={wishlist.slug}
      lists={lists}
    />
  );
}
