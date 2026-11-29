import { config } from "dotenv";
config({ path: ".env" });
config({ path: ".env.local", override: true });

import { extractFromUrl } from "../src/lib/ai/operations";
import { downloadProductImage } from "../src/lib/ai/images";
import { createId, readWishlist, writeWishlist } from "../src/lib/storage/wishlist-store";
import { ProductSchema, type RetailerOffer } from "../src/lib/schemas/wishlist";
import { sanitizeText, sanitizeUrl } from "../src/lib/security/sanitize";

async function main() {
  const rawUrl = process.argv[2];
  if (!rawUrl) {
    throw new Error("Pass a product URL");
  }

  // Prefer a clean Amazon product URL without tracking junk
  const cleaned = (() => {
    try {
      const u = new URL(rawUrl);
      const match = u.pathname.match(/\/dp\/([A-Z0-9]{10})/i);
      if (u.hostname.includes("amazon.") && match) {
        return `https://www.amazon.com/dp/${match[1]}`;
      }
    } catch {
      // keep original
    }
    return rawUrl;
  })();

  console.log(`Extracting from ${cleaned} …`);
  const { draft, usage } = await extractFromUrl(cleaned);
  console.log("AI usage:", usage);
  console.log("Draft name:", draft.name);
  console.log("Draft price:", draft.originalPrice);
  console.log("Draft image:", draft.imageUrl);

  if (!draft.name) {
    throw new Error("Could not extract a product name");
  }

  const doc = await readWishlist();
  const now = new Date().toISOString();
  const id = createId("prod");

  const imageUrl = draft.imageUrl?.startsWith("http")
    ? ((await downloadProductImage(draft.imageUrl, id)) ?? draft.imageUrl)
    : draft.imageUrl ?? null;

  const offers: RetailerOffer[] = [];
  for (const offer of draft.offers ?? []) {
    const url = sanitizeUrl(offer.url) ?? sanitizeUrl(cleaned);
    if (!url) continue;
    offers.push({
      id: createId("offer"),
      retailer: sanitizeText(offer.retailer || "Amazon", 80),
      price: offer.price,
      shipping: offer.shipping,
      currency: "USD",
      url,
      inStock: offer.inStock,
      condition: offer.condition ?? "new",
      matchConfidence: offer.matchConfidence ?? "medium",
      notes: offer.notes ? sanitizeText(offer.notes, 300) : "Added from Amazon product URL",
      retrievedAt: now,
      isPreferred: offer.retailer?.toLowerCase().includes("amazon") ?? true,
    });
  }

  if (offers.length === 0 && draft.originalPrice != null) {
    offers.push({
      id: createId("offer"),
      retailer: "Amazon",
      price: draft.originalPrice,
      shipping: null,
      currency: "USD",
      url: cleaned,
      inStock: null,
      condition: "new",
      matchConfidence: "high",
      notes: "Source product page",
      retrievedAt: now,
      isPreferred: true,
    });
  }

  const product = ProductSchema.parse({
    id,
    name: sanitizeText(draft.name, 200),
    description: sanitizeText(draft.description ?? "", 1000),
    imageUrl,
    category: draft.category ?? "Toys",
    priority: "high",
    isTopWish: false,
    preferredColor: draft.preferredColor,
    preferredSize: draft.preferredSize,
    preferredVariation: draft.preferredVariation,
    brand: draft.brand,
    modelNumber: draft.modelNumber,
    upc: draft.upc,
    originalPrice: draft.originalPrice,
    displayOrder: doc.products.length,
    sourceUrl: sanitizeUrl(draft.sourceUrl) ?? cleaned,
    offers,
    lastCheckedAt: now,
    isDemo: false,
    createdAt: now,
    updatedAt: now,
  });

  doc.products.push(product);
  await writeWishlist(doc);
  console.log(`Saved product ${product.id}: ${product.name}`);
  console.log(`Image: ${product.imageUrl}`);
  console.log(`Price: ${product.originalPrice}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
