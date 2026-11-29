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
    if (Array.isArray(doc.lists)) return doc.lists;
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
    const lists = entries
      .filter((entry) => entry.wishlist.isPublic)
      .map((entry) => ({
        slug: entry.wishlist.slug,
        name: entry.profile?.displayName ?? entry.wishlist.title,
        title: entry.wishlist.title,
        profileImageUrl: entry.profile?.profileImageUrl ?? null,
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
