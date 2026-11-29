import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { safeFetchBinary } from "@/lib/url/fetch-safe";
import { sanitizeUrl } from "@/lib/security/sanitize";

const PRODUCTS_DIR = path.join(process.cwd(), "public", "images", "products");
const PROFILES_DIR = path.join(process.cwd(), "public", "images", "profiles");

function extensionFromContentType(contentType: string | null, fallback = "jpg"): string {
  if (!contentType) return fallback;
  if (contentType.includes("png")) return "png";
  if (contentType.includes("webp")) return "webp";
  if (contentType.includes("gif")) return "gif";
  if (contentType.includes("jpeg") || contentType.includes("jpg")) return "jpg";
  return fallback;
}

export async function downloadProductImage(
  imageUrl: string,
  productId: string,
): Promise<string | null> {
  const safe = sanitizeUrl(imageUrl);
  if (!safe) return null;

  try {
    const { buffer, contentType } = await safeFetchBinary(safe, 3_000_000);
    const ext = extensionFromContentType(contentType);
    await mkdir(PRODUCTS_DIR, { recursive: true });
    const filename = `${productId}-${randomBytes(4).toString("hex")}.${ext}`;
    await writeFile(path.join(PRODUCTS_DIR, filename), buffer);
    return `/images/products/${filename}`;
  } catch {
    return null;
  }
}

export async function saveUploadedProductImage(params: {
  buffer: Buffer;
  mimeType: string;
  productId?: string;
}): Promise<string> {
  await mkdir(PRODUCTS_DIR, { recursive: true });
  const ext = extensionFromContentType(params.mimeType, "png");
  const id = params.productId ?? `upload_${Date.now().toString(36)}`;
  const filename = `${id}-${randomBytes(4).toString("hex")}.${ext}`;
  await writeFile(path.join(PRODUCTS_DIR, filename), params.buffer);
  return `/images/products/${filename}`;
}

export async function saveUploadedProfileImage(params: {
  buffer: Buffer;
  mimeType: string;
  profileKey?: string;
}): Promise<string> {
  await mkdir(PROFILES_DIR, { recursive: true });
  const ext = extensionFromContentType(params.mimeType, "jpg");
  const id = (params.profileKey || "profile")
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "profile";
  const filename = `${id}-${randomBytes(4).toString("hex")}.${ext}`;
  await writeFile(path.join(PROFILES_DIR, filename), params.buffer);
  return `/images/profiles/${filename}`;
}
