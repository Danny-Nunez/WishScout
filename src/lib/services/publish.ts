import path from "node:path";
import { mkdir } from "node:fs/promises";
import { getRepositories } from "@/lib/repositories";
import {
  WishlistDocumentSchema,
  type Product,
  type RetailerOffer,
  type WishlistDocument,
} from "@/lib/schemas/wishlist";
import { isQualifyingNewOffer } from "@/lib/pricing/condition";
import { sanitizeProductDescription } from "@/lib/security/sanitize";
import { affiliateUrl } from "@/lib/sovrn";
import { atomicWriteFile } from "@/lib/storage/atomic-write";
import { nowIso } from "@/lib/schemas/collections";

function publicOfferUrl(rawUrl: string, productId: string): string {
  return (
    affiliateUrl(rawUrl, { cuid: `ws_${productId.replace(/-/g, "").slice(0, 24)}` }) ??
    rawUrl
  );
}

const PUBLIC_DATA_DIR = path.join(process.cwd(), "public", "data");
const DATA_DIR = path.join(process.cwd(), "data");
const PUBLIC_WISHLIST_PATH = path.join(PUBLIC_DATA_DIR, "wishlist.json");
const LEGACY_WISHLIST_PATH = path.join(DATA_DIR, "wishlist.json");
// Use `lists/` (not `wishlists/`) so a root-owned leftover folder cannot block publishes.
const PUBLIC_WISHLISTS_DIR = path.join(PUBLIC_DATA_DIR, "lists");
const DATA_WISHLISTS_DIR = path.join(DATA_DIR, "lists");
const PUBLIC_INDEX_PATH = path.join(PUBLIC_WISHLISTS_DIR, "index.json");
const DATA_INDEX_PATH = path.join(DATA_WISHLISTS_DIR, "index.json");

export type WishlistIndexEntry = {
  slug: string;
  name: string;
  title: string;
  profileImageUrl: string | null;
  giftCount?: number;
  reservedCount?: number;
};

export type WishlistIndexDocument = {
  lists: WishlistIndexEntry[];
  updatedAt: string;
};

function slugPaths(slug: string) {
  return {
    publicPath: path.join(PUBLIC_WISHLISTS_DIR, `${slug}.json`),
    dataPath: path.join(DATA_WISHLISTS_DIR, `${slug}.json`),
  };
}

/**
 * Build a sanitized public wishlist snapshot compatible with WishlistPage.
 * Excludes recommendations, settings, AI usage, and internal admin fields.
 */
export async function buildPublicWishlistDocument(
  wishlistId: string,
): Promise<WishlistDocument> {
  const repos = getRepositories();
  const wishlist = await repos.wishlists.getById(wishlistId);
  if (!wishlist) {
    throw new Error(`Wishlist not found: ${wishlistId}`);
  }
  if (!wishlist.isPublic) {
    throw new Error("Wishlist is not marked public");
  }

  const profile = await repos.profiles.getById(wishlist.profileId);
  if (!profile) {
    throw new Error(`Profile not found for wishlist ${wishlistId}`);
  }

  const items = (await repos.wishlistItems.list())
    .filter((item) => item.wishlistId === wishlistId)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const products = await repos.products.list();
  const productMap = new Map(products.map((p) => [p.id, p]));
  const offers = await repos.productOffers.list();

  const publicProducts: Product[] = [];

  for (const item of items) {
    const product = productMap.get(item.productId);
    if (!product || !product.approved) continue;

    const productOffers: RetailerOffer[] = offers
      .filter(
        (o) =>
          o.productId === product.id &&
          o.approved &&
          isQualifyingNewOffer({
            condition: o.condition,
            notes: o.notes,
            url: o.url,
          }),
      )
      .map((o) => ({
        id: o.id,
        retailer: o.retailer,
        price: o.price,
        shipping: o.shipping,
        currency: "USD" as const,
        url: publicOfferUrl(o.url, product.id),
        inStock: o.inStock,
        condition: o.condition,
        matchConfidence: o.matchConfidence,
        notes: o.notes ?? null,
        retrievedAt: o.retrievedAt,
        isPreferred: o.isPreferred,
      }));

    // If preferred was used/open-box and got filtered out, mark cheapest new as preferred.
    if (productOffers.length > 0 && !productOffers.some((o) => o.isPreferred)) {
      const cheapest = [...productOffers]
        .filter((o) => o.price != null)
        .sort(
          (a, b) =>
            (a.price ?? Infinity) + (a.shipping ?? 0) -
            ((b.price ?? Infinity) + (b.shipping ?? 0)),
        )[0];
      if (cheapest) cheapest.isPreferred = true;
    }

    publicProducts.push({
      id: product.id,
      name: product.name,
      description: sanitizeProductDescription(product.description),
      imageUrl: product.imageUrl,
      category: product.category,
      priority: item.priority,
      isTopWish: item.isTopWish,
      preferredColor: item.preferredColor ?? null,
      preferredSize: item.preferredSize ?? null,
      preferredVariation: item.preferredVariation ?? null,
      brand: product.brand ?? null,
      modelNumber: product.modelNumber ?? null,
      upc: product.upc ?? null,
      originalPrice: product.originalPrice,
      displayOrder: item.displayOrder,
      sourceUrl: product.sourceUrl ?? null,
      offers: productOffers,
      lastCheckedAt: product.lastCheckedAt,
      isDemo: product.isDemo,
      reservedByName: item.reservedByName ?? null,
      reservedAt: item.reservedAt ?? null,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    });
  }

  return WishlistDocumentSchema.parse({
    schemaVersion: 1,
    config: {
      title: wishlist.title,
      subtitle: wishlist.subtitle ?? null,
      shareTitle: wishlist.shareTitle,
      currency: "USD",
      locale: wishlist.locale,
    },
    profile: {
      name: profile.displayName,
      welcomeMessage: profile.welcomeMessage,
      profileImageUrl: profile.profileImageUrl,
      ageNote: profile.ageNote ?? null,
    },
    display: {
      defaultSort: wishlist.defaultSort,
      showDemoBadge: wishlist.showDemoBadge,
      enablePublicAi: false,
    },
    products: publicProducts,
    lastUpdatedAt: nowIso(),
  });
}

async function writeWishlistIndex(): Promise<WishlistIndexDocument> {
  const repos = getRepositories();
  const wishlists = (await repos.wishlists.list()).filter((w) => w.isPublic);
  const profiles = await repos.profiles.list();
  const profileMap = new Map(profiles.map((p) => [p.id, p]));

  const items = await repos.wishlistItems.list();
  const countByWishlist = new Map<string, number>();
  const reservedByWishlist = new Map<string, number>();
  for (const item of items) {
    countByWishlist.set(item.wishlistId, (countByWishlist.get(item.wishlistId) ?? 0) + 1);
    if (item.reservedByName) {
      reservedByWishlist.set(
        item.wishlistId,
        (reservedByWishlist.get(item.wishlistId) ?? 0) + 1,
      );
    }
  }

  const lists: WishlistIndexEntry[] = wishlists
    .map((w) => {
      const profile = profileMap.get(w.profileId);
      return {
        slug: w.slug,
        name: profile?.displayName ?? w.title,
        title: w.title,
        profileImageUrl: profile?.profileImageUrl ?? null,
        giftCount: countByWishlist.get(w.id) ?? 0,
        reservedCount: reservedByWishlist.get(w.id) ?? 0,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  const doc: WishlistIndexDocument = {
    lists,
    updatedAt: nowIso(),
  };
  const payload = `${JSON.stringify(doc, null, 2)}\n`;
  await mkdir(PUBLIC_WISHLISTS_DIR, { recursive: true });
  await mkdir(DATA_WISHLISTS_DIR, { recursive: true });
  await atomicWriteFile(PUBLIC_INDEX_PATH, payload);
  await atomicWriteFile(DATA_INDEX_PATH, payload);
  return doc;
}

function isPrimarySlug(slug: string, allSlugs: string[]): boolean {
  if (slug === "juliet-christmas") return true;
  return allSlugs[0] === slug && !allSlugs.includes("juliet-christmas");
}

async function writeSnapshotBestEffort(filePath: string, payload: string): Promise<void> {
  try {
    await mkdir(path.dirname(filePath), { recursive: true });
    await atomicWriteFile(filePath, payload);
  } catch (error) {
    // Vercel serverless filesystem is read-only outside /tmp — DB remains source of truth.
    console.warn(
      `[publish] skipped file write ${filePath}:`,
      error instanceof Error ? error.message : error,
    );
  }
}

export async function publishWishlistSnapshot(wishlistId: string): Promise<WishlistDocument> {
  const repos = getRepositories();
  const wishlist = await repos.wishlists.getById(wishlistId);
  if (!wishlist) throw new Error(`Wishlist not found: ${wishlistId}`);

  const doc = await buildPublicWishlistDocument(wishlistId);
  const payload = `${JSON.stringify(doc, null, 2)}\n`;
  const { publicPath, dataPath } = slugPaths(wishlist.slug);

  await writeSnapshotBestEffort(publicPath, payload);
  await writeSnapshotBestEffort(dataPath, payload);

  const allPublic = (await repos.wishlists.list())
    .filter((w) => w.isPublic)
    .map((w) => w.slug);
  if (isPrimarySlug(wishlist.slug, allPublic)) {
    await writeSnapshotBestEffort(PUBLIC_WISHLIST_PATH, payload);
    await writeSnapshotBestEffort(LEGACY_WISHLIST_PATH, payload);
  }

  try {
    await writeWishlistIndex();
  } catch (error) {
    console.warn(
      "[publish] skipped wishlist index write:",
      error instanceof Error ? error.message : error,
    );
  }
  return doc;
}

export async function publishAllPublicWishlists(): Promise<WishlistDocument[]> {
  const wishlists = (await getRepositories().wishlists.list()).filter((w) => w.isPublic);
  const docs: WishlistDocument[] = [];
  for (const wishlist of wishlists) {
    docs.push(await publishWishlistSnapshot(wishlist.id));
  }
  if (docs.length === 0) {
    await writeWishlistIndex();
  }
  return docs;
}

/** @deprecated Prefer publishWishlistSnapshot / publishAllPublicWishlists */
export async function publishPrimaryWishlist(): Promise<WishlistDocument | null> {
  const wishlists = await getRepositories().wishlists.list();
  const primary =
    wishlists.find((w) => w.slug === "juliet-christmas") ?? wishlists[0] ?? null;
  if (!primary) return null;
  return publishWishlistSnapshot(primary.id);
}
