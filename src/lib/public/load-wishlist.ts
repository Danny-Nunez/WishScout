import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { WishlistDocumentSchema, type WishlistDocument } from "@/lib/schemas/wishlist";
import {
  buildPublicWishlistDocument,
  type WishlistIndexDocument,
  type WishlistIndexEntry,
} from "@/lib/services/publish";
import {
  getWishlistBySlug,
  listWishlistsWithProfiles,
} from "@/lib/services/wishlist";

const DATA_DIR = path.join(process.cwd(), "data");
const PUBLIC_DIR = path.join(process.cwd(), "public", "data");

async function readJsonIfExists(filePath: string): Promise<unknown | null> {
  try {
    return JSON.parse(await readFile(filePath, "utf8"));
  } catch {
    return null;
  }
}

async function loadWishlistBySlugFromFiles(slug: string): Promise<WishlistDocument | null> {
  const candidates = [
    path.join(DATA_DIR, "lists", `${slug}.json`),
    path.join(PUBLIC_DIR, "lists", `${slug}.json`),
    path.join(DATA_DIR, "wishlists", `${slug}.json`),
    path.join(PUBLIC_DIR, "wishlists", `${slug}.json`),
  ];
  for (const filePath of candidates) {
    const raw = await readJsonIfExists(filePath);
    if (!raw) continue;
    const parsed = WishlistDocumentSchema.safeParse(raw);
    if (parsed.success) return parsed.data;
  }
  return null;
}

/** Live DB first (Vercel admin), then published JSON snapshots (static/local). */
export async function loadWishlistBySlug(slug: string): Promise<WishlistDocument | null> {
  try {
    const wishlist = await getWishlistBySlug(slug);
    if (wishlist?.isPublic) {
      return await buildPublicWishlistDocument(wishlist.id);
    }
  } catch (error) {
    console.warn("[loadWishlistBySlug] live storage unavailable:", error);
  }
  return loadWishlistBySlugFromFiles(slug);
}

function reservedFromProducts(
  products: { reservedByName?: string | null }[] | undefined,
): number {
  if (!products?.length) return 0;
  return products.filter((p) => Boolean(p.reservedByName)).length;
}

async function enrichIndexEntry(entry: WishlistIndexEntry): Promise<WishlistIndexEntry> {
  if (typeof entry.giftCount === "number" && typeof entry.reservedCount === "number") {
    return entry;
  }
  const full = await loadWishlistBySlugFromFiles(entry.slug);
  return {
    ...entry,
    giftCount: entry.giftCount ?? full?.products?.length ?? 0,
    reservedCount: entry.reservedCount ?? reservedFromProducts(full?.products),
  };
}

async function loadWishlistIndexFromFiles(): Promise<WishlistIndexEntry[]> {
  const candidates = [
    path.join(DATA_DIR, "lists", "index.json"),
    path.join(PUBLIC_DIR, "lists", "index.json"),
    path.join(DATA_DIR, "wishlists", "index.json"),
    path.join(PUBLIC_DIR, "wishlists", "index.json"),
  ];
  for (const filePath of candidates) {
    const raw = await readJsonIfExists(filePath);
    if (!raw || typeof raw !== "object") continue;
    const doc = raw as WishlistIndexDocument;
    if (!Array.isArray(doc.lists)) continue;
    return Promise.all(doc.lists.map(enrichIndexEntry));
  }

  for (const dir of [
    path.join(DATA_DIR, "lists"),
    path.join(PUBLIC_DIR, "lists"),
    path.join(DATA_DIR, "wishlists"),
    path.join(PUBLIC_DIR, "wishlists"),
  ]) {
    try {
      const files = await readdir(dir);
      const lists: WishlistIndexEntry[] = [];
      for (const file of files) {
        if (!file.endsWith(".json") || file === "index.json") continue;
        const slug = file.replace(/\.json$/, "");
        const doc = await loadWishlistBySlugFromFiles(slug);
        if (!doc) continue;
        lists.push({
          slug,
          name: doc.profile.name,
          title: doc.config.title,
          profileImageUrl: doc.profile.profileImageUrl,
          giftCount: doc.products?.length ?? 0,
          reservedCount: reservedFromProducts(doc.products),
        });
      }
      if (lists.length > 0) {
        return lists.sort((a, b) => a.name.localeCompare(b.name));
      }
    } catch {
      // try next dir
    }
  }

  const legacy =
    (await readJsonIfExists(path.join(DATA_DIR, "wishlist.json"))) ??
    (await readJsonIfExists(path.join(PUBLIC_DIR, "wishlist.json")));
  if (legacy) {
    const parsed = WishlistDocumentSchema.safeParse(legacy);
    if (parsed.success) {
      return [
        {
          slug: "juliet-christmas",
          name: parsed.data.profile.name,
          title: parsed.data.config.title,
          profileImageUrl: parsed.data.profile.profileImageUrl,
          giftCount: parsed.data.products?.length ?? 0,
          reservedCount: reservedFromProducts(parsed.data.products),
        },
      ];
    }
  }
  return [];
}

/** Live public lists from storage, then file index for static export. */
export async function loadWishlistIndex(): Promise<WishlistIndexEntry[]> {
  try {
    const entries = await listWishlistsWithProfiles();
    const { getRepositories } = await import("@/lib/repositories");
    const items = await getRepositories().wishlistItems.list();
    const countByWishlist = new Map<string, number>();
    const reservedByWishlist = new Map<string, number>();
    for (const item of items) {
      countByWishlist.set(
        item.wishlistId,
        (countByWishlist.get(item.wishlistId) ?? 0) + 1,
      );
      if (item.reservedByName) {
        reservedByWishlist.set(
          item.wishlistId,
          (reservedByWishlist.get(item.wishlistId) ?? 0) + 1,
        );
      }
    }
    const lists = entries
      .filter((entry) => entry.wishlist.isPublic)
      .map((entry) => ({
        slug: entry.wishlist.slug,
        name: entry.profile?.displayName ?? entry.wishlist.title,
        title: entry.wishlist.title,
        profileImageUrl: entry.profile?.profileImageUrl ?? null,
        giftCount: countByWishlist.get(entry.wishlist.id) ?? 0,
        reservedCount: reservedByWishlist.get(entry.wishlist.id) ?? 0,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
    if (lists.length > 0) return lists;
  } catch (error) {
    console.warn("[loadWishlistIndex] live storage unavailable:", error);
  }
  return loadWishlistIndexFromFiles();
}

export async function listPublishedWishlistSlugs(): Promise<string[]> {
  const index = await loadWishlistIndex();
  return index.map((entry) => entry.slug);
}
