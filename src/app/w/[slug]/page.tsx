import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { WishlistPage } from "@/components/public/WishlistPage";
import {
  listPublishedWishlistSlugs,
  loadWishlistBySlug,
} from "@/lib/public/load-wishlist";
import { absoluteAssetUrl, getSiteOrigin } from "@/lib/public/site-url";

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
  const origin = getSiteOrigin();
  const pageUrl = `${origin}/w/${slug}`;

  if (!wishlist) {
    return { title: "Wishlist | WishScouts" };
  }

  const listName =
    wishlist.config.shareTitle?.trim() ||
    wishlist.config.title?.trim() ||
    `${wishlist.profile.name}'s Wishlist`;
  const title = listName.includes("WishScouts") ? listName : `${listName} | WishScouts`;
  const description =
    wishlist.profile.welcomeMessage?.trim() ||
    `Browse ${wishlist.profile.name}'s wishlist and reserve a gift.`;
  const imageUrl =
    absoluteAssetUrl(wishlist.profile.profileImageUrl, origin) ||
    absoluteAssetUrl("/images/decorations/profile-placeholder.svg", origin);

  return {
    title,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      type: "website",
      url: pageUrl,
      siteName: "WishScouts",
      title: listName,
      description,
      images: imageUrl
        ? [
            {
              url: imageUrl,
              width: 600,
              height: 600,
              alt: `${wishlist.profile.name}'s profile photo`,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary",
      title: listName,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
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
