const UNSAFE_SCHEMES = /^(javascript|data|vbscript|file|blob):/i;

export function sanitizeText(input: string, maxLength = 2000): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .replace(/<[^>]*>/g, "")
    .trim()
    .slice(0, maxLength);
}

/** True when a "description" is actually an image/page URL (bad ingest). */
export function isUrlLikeText(value: string | null | undefined): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (/^https?:\/\//i.test(trimmed)) return true;
  if (/\.(webp|jpe?g|png|gif|tif|tiff|svg)(\?|$)/i.test(trimmed)) return true;
  return false;
}

/** Keep product blurbs; drop accidental image/product URLs stored as description. */
export function sanitizeProductDescription(
  value: string | null | undefined,
  maxLength = 1000,
): string {
  if (!value) return "";
  const cleaned = sanitizeText(value, maxLength);
  if (!cleaned || isUrlLikeText(cleaned)) return "";
  return cleaned;
}

/** First name only — first token, letters / apostrophe / hyphen. */
export function toFirstName(input: string, maxLength = 24): string {
  const first = sanitizeText(input, 80).split(/\s+/)[0] ?? "";
  return first.replace(/[^\p{L}'-]/gu, "").slice(0, maxLength);
}

export function isSafeHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return false;
    if (UNSAFE_SCHEMES.test(value)) return false;
    return true;
  } catch {
    return false;
  }
}

export function sanitizeUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!isSafeHttpUrl(trimmed)) return null;
  return trimmed;
}

export function rejectUnsafeUrl(value: string): string {
  const safe = sanitizeUrl(value);
  if (!safe) {
    throw new Error("Unsafe or invalid URL scheme. Only http(s) URLs are allowed.");
  }
  return safe;
}
