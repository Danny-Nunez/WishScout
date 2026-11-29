import { copyFile, mkdir, readFile, access } from "node:fs/promises";
import path from "node:path";
import {
  WishlistDocumentSchema,
  type WishlistDocument,
  type Product,
  type Profile,
  type DisplaySettings,
  type WishlistConfig,
} from "@/lib/schemas/wishlist";
import { atomicWriteFile } from "@/lib/storage/atomic-write";

const ROOT = process.cwd();
export const WISHLIST_PATH = path.join(ROOT, "data", "wishlist.json");
export const PUBLIC_WISHLIST_PATH = path.join(ROOT, "public", "data", "wishlist.json");
export const BACKUP_DIR = path.join(ROOT, "data", "backups");

async function fileExists(filePath: string): Promise<boolean> {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

export async function readWishlist(): Promise<WishlistDocument> {
  const raw = await readFile(WISHLIST_PATH, "utf8");
  const parsed: unknown = JSON.parse(raw);
  return WishlistDocumentSchema.parse(parsed);
}

export async function backupWishlist(): Promise<string | null> {
  if (!(await fileExists(WISHLIST_PATH))) return null;
  await mkdir(BACKUP_DIR, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const backupPath = path.join(BACKUP_DIR, `wishlist-${stamp}.json`);
  await copyFile(WISHLIST_PATH, backupPath);
  return backupPath;
}

export async function writeWishlist(doc: WishlistDocument): Promise<WishlistDocument> {
  const validated = WishlistDocumentSchema.parse({
    ...doc,
    lastUpdatedAt: new Date().toISOString(),
  });
  await backupWishlist();
  const payload = `${JSON.stringify(validated, null, 2)}\n`;
  await atomicWriteFile(WISHLIST_PATH, payload);
  await mkdir(path.dirname(PUBLIC_WISHLIST_PATH), { recursive: true });
  await atomicWriteFile(PUBLIC_WISHLIST_PATH, payload);
  return validated;
}

export async function updateProducts(
  updater: (products: Product[]) => Product[],
): Promise<WishlistDocument> {
  const doc = await readWishlist();
  const products = updater(doc.products).map((p, index) => ({
    ...p,
    displayOrder: p.displayOrder ?? index,
    updatedAt: new Date().toISOString(),
  }));
  return writeWishlist({ ...doc, products });
}

export async function updateProfile(profile: Profile): Promise<WishlistDocument> {
  const doc = await readWishlist();
  return writeWishlist({ ...doc, profile: profile });
}

export async function updateConfig(config: WishlistConfig): Promise<WishlistDocument> {
  const doc = await readWishlist();
  return writeWishlist({ ...doc, config });
}

export async function updateDisplay(display: DisplaySettings): Promise<WishlistDocument> {
  const doc = await readWishlist();
  return writeWishlist({ ...doc, display });
}

export function createId(prefix = "item"): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
