import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { safeFetchBinary } from "@/lib/url/fetch-safe";
import { sanitizeUrl } from "@/lib/security/sanitize";
import {
  canUseLocalPublicWrites,
  extensionFromContentType,
  sanitizeKeyPart,
  uploadPublicMedia,
} from "@/lib/storage/media-upload";

const PRODUCTS_DIR = path.join(process.cwd(), "public", "images", "products");
const PROFILES_DIR = path.join(process.cwd(), "public", "images", "profiles");

export async function downloadProductImage(
  imageUrl: string,
  productId: string,
): Promise<string | null> {
  const safe = sanitizeUrl(imageUrl);
  if (!safe) return null;

  try {
    const { buffer, contentType } = await safeFetchBinary(safe, 3_000_000);
    if (!canUseLocalPublicWrites()) {
      return await uploadPublicMedia({
        buffer,
        mimeType: contentType || "image/jpeg",
        folder: "products",
        keyPrefix: productId,
      });
    }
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
  const id = params.productId ?? `upload_${Date.now().toString(36)}`;
  if (!canUseLocalPublicWrites()) {
    return uploadPublicMedia({
      buffer: params.buffer,
      mimeType: params.mimeType,
      folder: "products",
      keyPrefix: id,
    });
  }

  try {
    await mkdir(PRODUCTS_DIR, { recursive: true });
    const ext = extensionFromContentType(params.mimeType, "png");
    const filename = `${sanitizeKeyPart(id)}-${randomBytes(4).toString("hex")}.${ext}`;
    await writeFile(path.join(PRODUCTS_DIR, filename), params.buffer);
    return `/images/products/${filename}`;
  } catch {
    return uploadPublicMedia({
      buffer: params.buffer,
      mimeType: params.mimeType,
      folder: "products",
      keyPrefix: id,
    });
  }
}

export async function saveUploadedProfileImage(params: {
  buffer: Buffer;
  mimeType: string;
  profileKey?: string;
}): Promise<string> {
  const id = sanitizeKeyPart(params.profileKey || "profile");
  if (!canUseLocalPublicWrites()) {
    return uploadPublicMedia({
      buffer: params.buffer,
      mimeType: params.mimeType,
      folder: "profiles",
      keyPrefix: id,
    });
  }

  try {
    await mkdir(PROFILES_DIR, { recursive: true });
    const ext = extensionFromContentType(params.mimeType, "jpg");
    const filename = `${id}-${randomBytes(4).toString("hex")}.${ext}`;
    await writeFile(path.join(PROFILES_DIR, filename), params.buffer);
    return `/images/profiles/${filename}`;
  } catch {
    // Local disk unavailable — fall through to Supabase (also used on Vercel).
    return uploadPublicMedia({
      buffer: params.buffer,
      mimeType: params.mimeType,
      folder: "profiles",
      keyPrefix: id,
    });
  }
}
