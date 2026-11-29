import { extractFromUrl } from "@/lib/ai/operations";
import { searchProductImages } from "@/lib/url/image-search";
import { extractProductMetadata } from "@/lib/url/extract-metadata";
import { safeFetchBinary, safeFetchText } from "@/lib/url/fetch-safe";
import { rejectUnsafeUrl, sanitizeUrl } from "@/lib/security/sanitize";
import { CategorySchema, type Category } from "@/lib/schemas/wishlist";
import {
  guessPreferredColor,
  guessPreferredSize,
  isBlockedProductHtml,
  variantIdFromUrl,
} from "@/lib/url/variant-hints";

export type CatalogUrlDraft = {
  name: string;
  description: string;
  brand: string | null;
  category: Category | null;
  originalPrice: number | null;
  imageUrl: string | null;
  sourceUrl: string;
  preferredSize: string | null;
  preferredColor: string | null;
  warnings: string[];
};

function guessCategory(text: string): Category | null {
  const hay = text.toLowerCase();
  if (/lego|toy|fidget|squish|doll|figurine|plush|puzzle/.test(hay)) return "Toys";
  if (/game|board game|card game/.test(hay)) return "Games";
  if (/book|novel|reader/.test(hay)) return "Books";
  if (/craft|crayon|marker|paint|clay|art kit|bead/.test(hay)) return "Arts & Crafts";
  if (/tablet|headphones|speaker|electronic|camera/.test(hay)) return "Electronics";
  if (
    /\b(shoe|shoes|sneaker|sneakers|boot|boots|sandal|sandals|clog|clogs|slipper|slippers|loafer|loafers|ugg|footwear)\b/.test(
      hay,
    )
  ) {
    return "Shoes";
  }
  if (/shirt|dress|legging|hoodie|jacket|clothing|apparel|jean|sweatshirt|tee\b/.test(hay)) {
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

function pickVariantImage(
  candidates: string[],
  color: string | null,
  variantId: string | null,
): string | null {
  if (candidates.length === 0) return null;
  const colorKey = color?.toLowerCase().replace(/\s+/g, "") ?? "";
  if (colorKey) {
    const match = candidates.find((url) =>
      url.toLowerCase().replace(/[^a-z0-9]/g, "").includes(colorKey),
    );
    if (match) return match;
  }
  if (variantId) {
    const match = candidates.find((url) => url.includes(variantId));
    if (match) return match;
  }
  return candidates[0] ?? null;
}

/**
 * Build a reviewable catalog draft from a product URL.
 * Prefills name/image/category/price/color/size when possible.
 */
export async function previewCatalogProductFromUrl(
  rawUrl: string,
  options?: { sizeHint?: string | null },
): Promise<CatalogUrlDraft> {
  const url = rejectUnsafeUrl(rawUrl);
  const warnings: string[] = [];
  const sizeHint = options?.sizeHint?.trim() || null;
  const variantId = variantIdFromUrl(url);

  let name = "";
  let description = "";
  let brand: string | null = null;
  let category: Category | null = null;
  let originalPrice: number | null = null;
  let imageUrl: string | null = null;
  let preferredSize: string | null = null;
  let preferredColor: string | null = null;
  let sourceUrl = url;
  let pageBlocked = false;
  let imageCandidates: string[] = [];

  try {
    const fetched = await safeFetchText(url);
    sourceUrl = fetched.finalUrl;
    pageBlocked = isBlockedProductHtml(fetched.body);
    const meta = extractProductMetadata(fetched.body, fetched.finalUrl);
    name = meta.name?.trim() || "";
    description = meta.description?.trim() || "";
    brand = meta.brand;
    originalPrice = meta.price;
    // Target HTML rarely includes price — enrich from RedSky when needed.
    if (originalPrice == null && /target\.com/i.test(fetched.finalUrl)) {
      try {
        const { fetchTargetLivePrice } = await import("@/lib/url/target-price");
        const target = await fetchTargetLivePrice(fetched.finalUrl);
        if (target?.salePrice != null) originalPrice = target.salePrice;
        else if (target?.listPrice != null) originalPrice = target.listPrice;
        if (!name && target?.title) name = target.title;
      } catch {
        // keep HTML/AI fallbacks
      }
    }
    preferredColor =
      meta.color || guessPreferredColor(`${name} ${description}`, fetched.finalUrl);
    preferredSize =
      meta.size ||
      guessPreferredSize(`${name} ${description} ${fetched.finalUrl}`);
    imageCandidates = meta.imageUrls?.length
      ? meta.imageUrls
      : meta.imageUrl
        ? [meta.imageUrl]
        : [];
    const picked = pickVariantImage(imageCandidates, preferredColor, variantId);
    imageUrl = await reachableImage(picked);
    category = guessCategory(`${name} ${description} ${brand ?? ""}`);
    if (pageBlocked) {
      warnings.push(
        "Retailer page blocked automated fetch (captcha). Using AI + web search for the exact URL colorway.",
      );
    }
  } catch {
    warnings.push("Could not read the product page directly; falling back to AI research.");
    pageBlocked = true;
  }

  const needsAi =
    pageBlocked ||
    !name ||
    !imageUrl ||
    !category ||
    originalPrice == null ||
    !preferredColor;

  if (needsAi) {
    try {
      const extracted = await extractFromUrl(url);
      const draft = extracted.draft;
      name = name || draft.name?.trim() || "";
      description = description || draft.description?.trim() || "";
      brand = brand || draft.brand;
      originalPrice = originalPrice ?? draft.originalPrice;
      sourceUrl = sanitizeUrl(draft.sourceUrl) || sourceUrl;
      preferredColor =
        preferredColor ||
        draft.preferredColor ||
        guessPreferredColor(`${draft.name} ${draft.description}`, sourceUrl);
      preferredSize =
        preferredSize ||
        draft.preferredSize ||
        guessPreferredSize(`${draft.name} ${draft.description} ${sourceUrl}`);
      if (!category && draft.category && CategorySchema.safeParse(draft.category).success) {
        category = draft.category;
      }
      // Prefer AI image when page was blocked or we still lack a verified photo.
      if (pageBlocked || !imageUrl) {
        imageUrl = (await reachableImage(draft.imageUrl)) || imageUrl;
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
    const query = [brand, name, preferredColor].filter(Boolean).join(" ");
    imageUrl = await imageByName(query);
    if (imageUrl) warnings.push("Image found via product photo search.");
  }

  if (!category && name) {
    category = guessCategory(`${name} ${description} ${brand ?? ""}`);
  }

  if (!preferredSize) {
    preferredSize = guessPreferredSize(`${name} ${description} ${sourceUrl}`);
  }
  const footwear =
    category === "Shoes" ||
    /boot|shoe|sneaker|sandal|clog|slipper|ugg|footwear/i.test(
      `${name} ${description} ${sourceUrl}`,
    );
  if (footwear && (!category || category === "Clothing" || category === "Other")) {
    category = "Shoes";
  }
  if (!preferredSize && sizeHint && footwear) {
    preferredSize = sizeHint;
    warnings.push(`Shoe size defaulted to ${sizeHint} from the shopper profile — change if needed.`);
  }

  if (!preferredColor) {
    preferredColor = guessPreferredColor(`${name} ${description}`, sourceUrl);
  }

  if (!name) warnings.push("Name was not detected — enter it manually.");
  if (!imageUrl) warnings.push("Image was not detected — paste an image URL or leave blank.");
  if (!category) warnings.push("Category was not detected — choose one before saving.");
  if ((category === "Clothing" || category === "Shoes") && !preferredSize) {
    warnings.push(
      category === "Shoes"
        ? "Shoe size was not detected — enter the size before saving."
        : "Size was not detected — enter the clothing size before saving.",
    );
  }
  if ((category === "Clothing" || category === "Shoes") && !preferredColor) {
    warnings.push(
      category === "Shoes"
        ? "Color was not detected — enter the colorway before saving shoes."
        : "Color was not detected — enter the colorway (e.g. Chestnut) before saving.",
    );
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
    preferredColor,
    warnings,
  };
}
