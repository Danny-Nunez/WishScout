import { extractFromUrl } from "@/lib/ai/operations";
import { searchProductImages } from "@/lib/url/image-search";
import { extractProductMetadata } from "@/lib/url/extract-metadata";
import { safeFetchBinary, safeFetchText } from "@/lib/url/fetch-safe";
import { rejectUnsafeUrl, sanitizeUrl } from "@/lib/security/sanitize";
import { CategorySchema, type Category } from "@/lib/schemas/wishlist";

export type CatalogUrlDraft = {
  name: string;
  description: string;
  brand: string | null;
  category: Category | null;
  originalPrice: number | null;
  imageUrl: string | null;
  sourceUrl: string;
  preferredSize: string | null;
  warnings: string[];
};

function guessSize(text: string): string | null {
  const patterns = [
    /\bsize\s*[:#-]?\s*([0-9]{1,2}\s*\/\s*[0-9]{1,2})\b/i,
    /\bsize\s*[:#-]?\s*((?:xxs|xs|s|m|l|xl|xxl|xxxl)(?:\s*\/\s*(?:xxs|xs|s|m|l|xl|xxl|xxxl))?)\b/i,
    /\bsize\s*[:#-]?\s*([0-9]{1,2}(?:Y|C|T)?)\b/i,
    /\b([0-9]{1,2}\s*\/\s*[0-9]{1,2})\s*(?:kids?|youth|girls?|boys?)?\b/i,
  ];
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match?.[1]) return match[1].replace(/\s+/g, "");
  }
  return null;
}

function guessCategory(text: string): Category | null {
  const hay = text.toLowerCase();
  if (/lego|toy|fidget|squish|doll|figurine|plush|puzzle/.test(hay)) return "Toys";
  if (/game|board game|card game/.test(hay)) return "Games";
  if (/book|novel|reader/.test(hay)) return "Books";
  if (/craft|crayon|marker|paint|clay|art kit|bead/.test(hay)) return "Arts & Crafts";
  if (/tablet|headphones|speaker|electronic|camera/.test(hay)) return "Electronics";
  if (/shirt|dress|legging|hoodie|jacket|clothing|apparel|clog|shoe|sneaker|boot|sandal/.test(hay)) {
    return "Clothing";
  }
  if (/sport|outdoor|bike|scooter/.test(hay)) return "Sports & Outdoors";
  if (/music|instrument|karaoke/.test(hay)) return "Music";
  return null;
}

async function reachableImage(url: string | null | undefined): Promise<string | null> {
  const safe = sanitizeUrl(url);
  if (!safe) return null;
  try {
    const { buffer, contentType } = await safeFetchBinary(safe, 1_500_000);
    if (buffer.byteLength < 800) return null;
    const head = buffer.subarray(0, 64).toString("utf8").toLowerCase();
    if (head.includes("<!doctype") || head.includes("<html")) return null;
    if (contentType && !contentType.includes("image") && !contentType.includes("octet-stream")) {
      return null;
    }
    return safe;
  } catch {
    return null;
  }
}

async function imageByName(name: string): Promise<string | null> {
  try {
    const hits = await searchProductImages(name, 6);
    for (const hit of hits) {
      const ok = await reachableImage(hit.imageUrl);
      if (ok) return ok;
      if (hit.thumbnailUrl) {
        const thumb = await reachableImage(hit.thumbnailUrl);
        if (thumb) return thumb;
      }
    }
  } catch {
    // best-effort
  }
  return null;
}

/**
 * Build a reviewable catalog draft from a product URL.
 * Prefills name/image/category/price when possible; blanks stay editable in admin UI.
 */
export async function previewCatalogProductFromUrl(rawUrl: string): Promise<CatalogUrlDraft> {
  const url = rejectUnsafeUrl(rawUrl);
  const warnings: string[] = [];

  let name = "";
  let description = "";
  let brand: string | null = null;
  let category: Category | null = null;
  let originalPrice: number | null = null;
  let imageUrl: string | null = null;
  let preferredSize: string | null = null;
  let sourceUrl = url;

  try {
    const fetched = await safeFetchText(url);
    sourceUrl = fetched.finalUrl;
    const meta = extractProductMetadata(fetched.body, fetched.finalUrl);
    name = meta.name?.trim() || "";
    description = meta.description?.trim() || "";
    brand = meta.brand;
    originalPrice = meta.price;
    imageUrl = await reachableImage(meta.imageUrl);
    category = guessCategory(`${name} ${description} ${brand ?? ""}`);
    preferredSize = guessSize(`${name} ${description}`);
  } catch {
    warnings.push("Could not read the product page directly; falling back to AI research.");
  }

  // Use AI when core fields are missing (common for Amazon/blocked pages).
  if (!name || !imageUrl || !category || originalPrice == null) {
    try {
      const extracted = await extractFromUrl(url);
      const draft = extracted.draft;
      name = name || draft.name?.trim() || "";
      description = description || draft.description?.trim() || "";
      brand = brand || draft.brand;
      originalPrice = originalPrice ?? draft.originalPrice;
      sourceUrl = sanitizeUrl(draft.sourceUrl) || sourceUrl;
      preferredSize = preferredSize || draft.preferredSize || guessSize(`${draft.name} ${draft.description}`);
      if (!category && draft.category && CategorySchema.safeParse(draft.category).success) {
        category = draft.category;
      }
      if (!imageUrl) {
        imageUrl = await reachableImage(draft.imageUrl);
      }
      warnings.push(...(draft.warnings ?? []));
    } catch (error) {
      warnings.push(
        error instanceof Error
          ? `AI enrich failed: ${error.message}`
          : "AI enrich failed.",
      );
    }
  }

  if (!imageUrl && name) {
    imageUrl = await imageByName([brand, name].filter(Boolean).join(" "));
    if (imageUrl) warnings.push("Image found via product photo search.");
  }

  if (!category && name) {
    category = guessCategory(`${name} ${description} ${brand ?? ""}`);
  }

  if (!preferredSize) {
    preferredSize = guessSize(`${name} ${description}`);
  }

  if (!name) warnings.push("Name was not detected — enter it manually.");
  if (!imageUrl) warnings.push("Image was not detected — paste an image URL or leave blank.");
  if (!category) warnings.push("Category was not detected — choose one before saving.");
  if (category === "Clothing" && !preferredSize) {
    warnings.push("Size was not detected — enter the clothing size before saving.");
  }

  return {
    name,
    description,
    brand,
    category,
    originalPrice,
    imageUrl,
    sourceUrl,
    preferredSize,
    warnings,
  };
}
