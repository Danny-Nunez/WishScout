import { randomBytes } from "node:crypto";
import { getSupabaseAdmin, getSupabaseEnv } from "@/lib/supabase/client";

export const MEDIA_BUCKET = "wishscout-media";

function isServerlessHost(): boolean {
  return Boolean(
    process.env.VERCEL ||
      process.env.AWS_LAMBDA_FUNCTION_NAME ||
      process.env.VERCEL_ENV,
  );
}

function canUseLocalPublicWrites(): boolean {
  if (isServerlessHost()) return false;
  return true;
}

function extensionFromContentType(contentType: string | null, fallback = "jpg"): string {
  if (!contentType) return fallback;
  if (contentType.includes("png")) return "png";
  if (contentType.includes("webp")) return "webp";
  if (contentType.includes("gif")) return "gif";
  if (contentType.includes("jpeg") || contentType.includes("jpg")) return "jpg";
  return fallback;
}

function sanitizeKeyPart(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "file"
  );
}

async function ensureMediaBucket(): Promise<void> {
  const admin = getSupabaseAdmin();
  const { data: buckets, error: listError } = await admin.storage.listBuckets();
  if (listError) {
    throw new Error(`Could not list storage buckets: ${listError.message}`);
  }
  if (buckets?.some((bucket) => bucket.name === MEDIA_BUCKET)) return;

  const { error: createError } = await admin.storage.createBucket(MEDIA_BUCKET, {
    public: true,
    fileSizeLimit: 3_000_000,
    allowedMimeTypes: ["image/jpeg", "image/png", "image/webp", "image/gif"],
  });
  if (createError && !/already exists|duplicate/i.test(createError.message)) {
    throw new Error(`Could not create storage bucket: ${createError.message}`);
  }
}

export async function uploadPublicMedia(params: {
  buffer: Buffer;
  mimeType: string;
  folder: "profiles" | "products";
  keyPrefix?: string;
}): Promise<string> {
  const { url } = getSupabaseEnv();
  if (!url) {
    throw new Error(
      "Image upload on Vercel requires Supabase. Set SUPABASE_URL and SUPABASE_SECRET_KEY.",
    );
  }

  await ensureMediaBucket();

  const ext = extensionFromContentType(params.mimeType, "jpg");
  const prefix = sanitizeKeyPart(params.keyPrefix || params.folder);
  const objectPath = `${params.folder}/${prefix}-${randomBytes(4).toString("hex")}.${ext}`;

  const admin = getSupabaseAdmin();
  const { error } = await admin.storage.from(MEDIA_BUCKET).upload(objectPath, params.buffer, {
    contentType: params.mimeType,
    upsert: false,
    cacheControl: "31536000",
  });
  if (error) {
    throw new Error(`Storage upload failed: ${error.message}`);
  }

  const { data } = admin.storage.from(MEDIA_BUCKET).getPublicUrl(objectPath);
  if (!data?.publicUrl) {
    throw new Error("Upload succeeded but no public URL was returned.");
  }
  return data.publicUrl;
}

export { canUseLocalPublicWrites, extensionFromContentType, sanitizeKeyPart };
