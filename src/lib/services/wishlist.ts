import { getRepositories } from "@/lib/repositories";
import {
  newId,
  nowIso,
  type CatalogProduct,
  type ProductOfferRecord,
  type WishlistItemRecord,
  type WishlistRecord,
} from "@/lib/schemas/collections";
import type { Priority } from "@/lib/schemas/wishlist";
import { publishWishlistSnapshot } from "@/lib/services/publish";

export async function getPrimaryWishlist(): Promise<WishlistRecord> {
  const wishlists = await getRepositories().wishlists.list();
  const primary =
    wishlists.find((w) => w.slug === "juliet-christmas") ?? wishlists[0];
  if (!primary) {
    throw new Error("No wishlist found. Run migration first.");
  }
  return primary;
}

export type WishlistItemView = {
  item: WishlistItemRecord;
  product: CatalogProduct;
  offers: ProductOfferRecord[];
};

export async function listWishlistViews(wishlistId: string): Promise<WishlistItemView[]> {
  const repos = getRepositories();
  const items = (await repos.wishlistItems.list())
    .filter((i) => i.wishlistId === wishlistId)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  const products = await repos.products.list();
  const offers = await repos.productOffers.list();
  const productMap = new Map(products.map((p) => [p.id, p]));

  return items
    .map((item) => {
      const product = productMap.get(item.productId);
      if (!product) return null;
      return {
        item,
        product,
        offers: offers.filter((o) => o.productId === product.id),
      };
    })
    .filter(Boolean) as WishlistItemView[];
}

export async function addProductToWishlist(params: {
  wishlistId: string;
  product: CatalogProduct;
  offers?: Omit<ProductOfferRecord, "id" | "productId" | "createdAt" | "updatedAt">[];
  priority?: Priority;
  isTopWish?: boolean;
  preferredColor?: string | null;
  preferredSize?: string | null;
  preferredVariation?: string | null;
}): Promise<WishlistItemView> {
  const repos = getRepositories();
  const stamp = nowIso();
  const product = {
    ...params.product,
    updatedAt: stamp,
  };
  await repos.products.upsert(product);

  for (const offer of params.offers ?? []) {
    await repos.productOffers.upsert({
      ...offer,
      id: newId(),
      productId: product.id,
      createdAt: stamp,
      updatedAt: stamp,
    });
  }

  const existing = (await repos.wishlistItems.list()).filter(
    (i) => i.wishlistId === params.wishlistId,
  );
  const already = existing.find((i) => i.productId === product.id);
  if (already) {
    await publishWishlistSnapshot(params.wishlistId);
    const offers = (await repos.productOffers.list()).filter(
      (o) => o.productId === product.id,
    );
    return { item: already, product, offers };
  }

  const item: WishlistItemRecord = {
    id: newId(),
    wishlistId: params.wishlistId,
    productId: product.id,
    priority: params.priority ?? "medium",
    isTopWish: params.isTopWish ?? false,
    preferredColor: params.preferredColor ?? null,
    preferredSize: params.preferredSize ?? null,
    preferredVariation: params.preferredVariation ?? null,
    displayOrder: existing.length,
    notes: null,
    reservedByName: null,
    reservedAt: null,
    createdAt: stamp,
    updatedAt: stamp,
  };
  await repos.wishlistItems.upsert(item);
  await publishWishlistSnapshot(params.wishlistId);

  const offers = (await repos.productOffers.list()).filter(
    (o) => o.productId === product.id,
  );
  return { item, product, offers };
}

export async function updateWishlistItem(
  itemId: string,
  patch: Partial<
    Pick<
      WishlistItemRecord,
      | "priority"
      | "isTopWish"
      | "preferredColor"
      | "preferredSize"
      | "preferredVariation"
      | "displayOrder"
      | "notes"
    >
  >,
): Promise<WishlistItemRecord> {
  const repos = getRepositories();
  const current = await repos.wishlistItems.getById(itemId);
  if (!current) throw new Error("Wishlist item not found");
  const next = {
    ...current,
    ...patch,
    updatedAt: nowIso(),
  };
  await repos.wishlistItems.upsert(next);
  await publishWishlistSnapshot(current.wishlistId);
  return next;
}

export async function removeWishlistItem(itemId: string): Promise<void> {
  const repos = getRepositories();
  const current = await repos.wishlistItems.getById(itemId);
  if (!current) return;
  await repos.wishlistItems.delete(itemId);
  const remaining = (await repos.wishlistItems.list())
    .filter((i) => i.wishlistId === current.wishlistId)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  for (const [index, item] of remaining.entries()) {
    if (item.displayOrder !== index) {
      await repos.wishlistItems.upsert({
        ...item,
        displayOrder: index,
        updatedAt: nowIso(),
      });
    }
  }
  await publishWishlistSnapshot(current.wishlistId);
}

export async function reorderWishlistItems(
  wishlistId: string,
  orderedItemIds: string[],
): Promise<void> {
  const repos = getRepositories();
  const items = await repos.wishlistItems.list();
  const map = new Map(
    items.filter((i) => i.wishlistId === wishlistId).map((i) => [i.id, i]),
  );
  for (const [index, id] of orderedItemIds.entries()) {
    const item = map.get(id);
    if (!item) continue;
    await repos.wishlistItems.upsert({
      ...item,
      displayOrder: index,
      updatedAt: nowIso(),
    });
  }
  await publishWishlistSnapshot(wishlistId);
}

export type GiftReservationResult = {
  productId: string;
  reservedByName: string | null;
  reservedAt: string | null;
};

export async function reserveGift(params: {
  productId: string;
  name: string;
}): Promise<GiftReservationResult> {
  const name = params.name.trim();
  if (name.length < 1 || name.length > 80) {
    throw new Error("Please enter a name (1–80 characters).");
  }

  const wishlist = await getPrimaryWishlist();
  const repos = getRepositories();
  const item = (await repos.wishlistItems.list()).find(
    (row) => row.wishlistId === wishlist.id && row.productId === params.productId,
  );
  if (!item) throw new Error("Gift not found on this wishlist.");

  if (item.reservedByName && item.reservedByName.toLowerCase() !== name.toLowerCase()) {
    throw new Error(`Already reserved by ${item.reservedByName}.`);
  }

  const stamp = nowIso();
  const next: WishlistItemRecord = {
    ...item,
    reservedByName: name,
    reservedAt: item.reservedAt ?? stamp,
    updatedAt: stamp,
  };
  await repos.wishlistItems.upsert(next);
  await publishWishlistSnapshot(wishlist.id);
  return {
    productId: params.productId,
    reservedByName: next.reservedByName ?? null,
    reservedAt: next.reservedAt ?? null,
  };
}

/** Admin-only: clear a reservation without requiring the guest name. */
export async function releaseGift(params: {
  productId?: string;
  itemId?: string;
}): Promise<GiftReservationResult> {
  const wishlist = await getPrimaryWishlist();
  const repos = getRepositories();
  const item = (await repos.wishlistItems.list()).find((row) => {
    if (params.itemId) return row.id === params.itemId;
    if (params.productId) {
      return row.wishlistId === wishlist.id && row.productId === params.productId;
    }
    return false;
  });
  if (!item) throw new Error("Gift not found on this wishlist.");

  if (!item.reservedByName) {
    return { productId: item.productId, reservedByName: null, reservedAt: null };
  }

  const next: WishlistItemRecord = {
    ...item,
    reservedByName: null,
    reservedAt: null,
    updatedAt: nowIso(),
  };
  await repos.wishlistItems.upsert(next);
  await publishWishlistSnapshot(item.wishlistId);
  return {
    productId: item.productId,
    reservedByName: null,
    reservedAt: null,
  };
}
