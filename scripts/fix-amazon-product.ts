import { config } from "dotenv";
config({ path: ".env" });

import { mkdir, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";
import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import { z } from "zod";
import { safeFetchText, safeFetchBinary } from "../src/lib/url/fetch-safe";
import { extractProductMetadata } from "../src/lib/url/extract-metadata";
import { createId, readWishlist, writeWishlist } from "../src/lib/storage/wishlist-store";
import { ProductSchema, type RetailerOffer } from "../src/lib/schemas/wishlist";
import { reserveBudget, reconcileBudget, releaseReservation } from "../src/lib/ai/budget";

const AmazonDraftSchema = z.object({
  name: z.string(),
  description: z.string().nullable(),
  brand: z.string().nullable(),
  price: z.number().nonnegative().nullable(),
  imageUrl: z.string().nullable(),
  color: z.string().nullable(),
  size: z.string().nullable(),
  warnings: z.array(z.string()).default([]),
});

const ASIN = "B0H7H6SPB8";
const AMAZON_URL = `https://www.amazon.com/dp/${ASIN}`;
const EXISTING_ID = "prod_mx0ttkol_ec8dmu";

async function downloadImage(imageUrl: string, productId: string): Promise<string | null> {
  try {
    const { buffer, contentType } = await safeFetchBinary(imageUrl, 3_000_000);
    const textStart = buffer.subarray(0, 64).toString("utf8").toLowerCase();
    if (textStart.includes("<!doctype") || textStart.includes("<html")) {
      console.warn("Downloaded HTML instead of image, skipping:", imageUrl);
      return null;
    }
    let ext = "jpg";
    if (contentType?.includes("png")) ext = "png";
    else if (contentType?.includes("webp")) ext = "webp";
    const dir = path.join(process.cwd(), "public", "images", "products");
    await mkdir(dir, { recursive: true });
    const filename = `${productId}-${randomBytes(4).toString("hex")}.${ext}`;
    await writeFile(path.join(dir, filename), buffer);
    return `/images/products/${filename}`;
  } catch (error) {
    console.warn("Image download failed:", error instanceof Error ? error.message : error);
    return null;
  }
}

async function main() {
  let metaName: string | null = null;
  let metaPrice: number | null = null;
  let metaImage: string | null = null;
  let pageExcerpt = "";

  try {
    const fetched = await safeFetchText(AMAZON_URL);
    const meta = extractProductMetadata(fetched.body, fetched.finalUrl);
    metaName = meta.name;
    metaPrice = meta.price;
    metaImage = meta.imageUrl;
    const amazonImages = [
      ...fetched.body.matchAll(/https:\/\/m\.media-amazon\.com\/images\/I\/[A-Za-z0-9._%-]+/g),
    ].map((m) => m[0]);
    const uniqueImages = [...new Set(amazonImages)].filter((u) => !u.includes("sprite"));
    if (!metaImage && uniqueImages[0]) metaImage = uniqueImages[0];
    // Prefer larger product images when available
    const large = uniqueImages.find((u) => /_SX\d+_|_AC_/.test(u)) ?? uniqueImages[0];
    if (large) metaImage = large;

    const priceMatch =
      fetched.body.match(/"priceAmount"\s*:\s*([0-9.]+)/) ||
      fetched.body.match(/"displayAmount"\s*:\s*"\$([0-9.]+)"/);
    if (!metaPrice && priceMatch?.[1]) metaPrice = Number(priceMatch[1]);

    pageExcerpt = [
      `Amazon ASIN: ${ASIN}`,
      `URL: ${AMAZON_URL}`,
      `Extracted name: ${meta.name}`,
      `Extracted price: ${meta.price}`,
      `Extracted image: ${meta.imageUrl}`,
      `Candidate images: ${uniqueImages.slice(0, 5).join(", ")}`,
      `Title: ${fetched.body.match(/<title[^>]*>([^<]+)/i)?.[1] ?? ""}`,
    ].join("\n");
    console.log("Page meta:", { metaName, metaPrice, metaImage });
  } catch (error) {
    console.warn("Direct Amazon fetch failed:", error instanceof Error ? error.message : error);
    pageExcerpt = `Amazon product ASIN ${ASIN} at ${AMAZON_URL}. Crunchy/squishy sensory textured stretchy peanut fidget toy.`;
  }

  const model = process.env.OPENAI_MODEL ?? "gpt-4.1-mini";
  const { reservationId } = await reserveBudget({
    operation: "fix-amazon-product",
    model,
    estimatedInputTokens: 2500,
    maxOutputTokens: 800,
    maxWebSearches: 2,
  });

  let draft: z.infer<typeof AmazonDraftSchema>;
  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.parse({
      model,
      tools: [{ type: "web_search" }],
      max_output_tokens: 800,
      instructions:
        "Extract ONLY the Amazon product for the given ASIN. Prefer amazon.com offer/image/price. Never substitute TikTok or unrelated retailers as the primary source. Use null when unverified.",
      text: { format: zodTextFormat(AmazonDraftSchema, "amazon_draft") },
      input: [
        {
          role: "user",
          content: [
            {
              type: "input_text",
              text: `Get product name, short description, brand, current advertised Amazon price in USD, and a direct Amazon product image URL (m.media-amazon.com if possible) for ASIN ${ASIN}.\nPrimary URL: ${AMAZON_URL}\n\nPage data:\n${pageExcerpt}`,
            },
          ],
        },
      ],
    });

    if (!response.output_parsed) {
      throw new Error("No structured Amazon draft returned");
    }
    draft = response.output_parsed;
    await reconcileBudget({
      reservationId,
      inputTokens: response.usage?.input_tokens ?? 0,
      outputTokens: response.usage?.output_tokens ?? 0,
      webSearchCalls: response.output.filter((i) => i.type === "web_search_call").length,
      status: "completed",
    });
  } catch (error) {
    await releaseReservation(reservationId, error instanceof Error ? error.message : "failed");
    throw error;
  }

  console.log("AI draft:", draft);

  const name = draft.name || metaName || "Crunchy Peanut Squishy Sensory Toy";
  const price = draft.price ?? metaPrice;
  let imageCandidate = draft.imageUrl || metaImage;

  // Prefer amazon media CDN
  if (imageCandidate && !imageCandidate.includes("media-amazon.com") && metaImage?.includes("media-amazon.com")) {
    imageCandidate = metaImage;
  }

  const localImage = imageCandidate ? await downloadImage(imageCandidate, EXISTING_ID) : null;
  if (!localImage) {
    // Remove broken previous HTML "jpg"
    try {
      await unlink(
        path.join(process.cwd(), "public/images/products/prod_mx0ttkol_ec8dmu-b82768e4.jpg"),
      );
    } catch {
      // ignore
    }
  }

  const doc = await readWishlist();
  const index = doc.products.findIndex((p) => p.id === EXISTING_ID);
  if (index < 0) throw new Error("Previously added product not found");

  const now = new Date().toISOString();
  const offers: RetailerOffer[] = [
    {
      id: createId("offer"),
      retailer: "Amazon",
      price: price ?? null,
      shipping: null,
      currency: "USD",
      url: AMAZON_URL,
      inStock: null,
      condition: "new",
      matchConfidence: "high",
      notes: "Observed advertised price from Amazon product page",
      retrievedAt: now,
      isPreferred: true,
    },
  ];

  const updated = ProductSchema.parse({
    ...doc.products[index],
    name,
    description:
      draft.description ||
      "Crunchy, squishy sensory fidget toy with a textured stretchy peanut shape.",
    imageUrl: localImage ?? (imageCandidate?.startsWith("http") ? imageCandidate : null),
    category: "Toys",
    brand: draft.brand && draft.brand !== "N/A" ? draft.brand : null,
    modelNumber: ASIN,
    upc: null,
    preferredColor: draft.color && draft.color !== "N/A" ? draft.color : null,
    preferredSize: draft.size && draft.size !== "N/A" ? draft.size : null,
    preferredVariation: null,
    originalPrice: price,
    sourceUrl: AMAZON_URL,
    offers,
    lastCheckedAt: now,
    isDemo: false,
    updatedAt: now,
  });

  doc.products[index] = updated;
  await writeWishlist(doc);
  console.log("Updated product:");
  console.log({
    id: updated.id,
    name: updated.name,
    price: updated.originalPrice,
    imageUrl: updated.imageUrl,
    sourceUrl: updated.sourceUrl,
  });
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
