import type { Metadata } from "next";
import { WishlistPicker } from "@/components/public/WishlistPicker";
import { loadWishlistIndex } from "@/lib/public/load-wishlist";

// Live Vercel/server build: load lists from Supabase at request time.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "WishScouts — Family wishlists",
  description: "Choose a wishlist to browse gifts and reserve something special.",
};

export default async function HomePage() {
  const lists = await loadWishlistIndex();
  return <WishlistPicker lists={lists} />;
}
