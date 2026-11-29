import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { WishlistPage } from "@/components/public/WishlistPage";
import {
  listPublishedWishlistSlugs,
  loadWishlistBySlug,
} from "@/lib/public/load-wishlist";

export const dynamic = "force-dynamic";
export const dynamicParams = true;

/** Used by optional `npm run build:static` (output: export). */
export async function generateStaticParams() {
  const slugs = await listPublishedWishlistSlugs();
  if (slugs.length === 0) return [{ slug: "juliet-christmas" }];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const wishlist = await loadWishlistBySlug(slug);
  if (!wishlist) {
    return { title: "Wishlist | WishScouts" };
  }
  return {
    title: wishlist.config.shareTitle || `${wishlist.profile.name}'s Wishlist | WishScouts`,
    description: wishlist.profile.welcomeMessage,
  };
}

export default async function PublicWishlistSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const wishlist = await loadWishlistBySlug(slug);
  if (!wishlist) notFound();
  return <WishlistPage initialData={wishlist} slug={slug} />;
}
