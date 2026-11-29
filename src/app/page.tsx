import type { Metadata } from "next";
import { WishlistPicker } from "@/components/public/WishlistPicker";
import { loadWishlistIndex } from "@/lib/public/load-wishlist";

// Live Vercel/server build: load lists from Supabase at request time.
export const dynamic = "force-dynamic";

const shareImage = {
  url: "/images/nice-list-share.webp",
  width: 700,
  height: 525,
  alt: "Santa’s Nice List — Adrien and Juliet",
} as const;

export const metadata: Metadata = {
  title: "Santa’s Nice List | WishScouts",
  description: "See who’s on Santa’s Nice List and open their Christmas wishlists.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "WishScouts",
    title: "Santa’s Nice List | WishScouts",
    description: "See who’s on Santa’s Nice List and open their Christmas wishlists.",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Santa’s Nice List | WishScouts",
    description: "See who’s on Santa’s Nice List and open their Christmas wishlists.",
    images: [shareImage.url],
  },
};

export default async function HomePage() {
  const lists = await loadWishlistIndex();
  return <WishlistPicker lists={lists} />;
}
