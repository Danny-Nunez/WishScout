import { NextResponse } from "next/server";
import { z } from "zod";
import { assertAdminAvailable } from "@/lib/security/admin-guard";
import { createId, readWishlist, writeWishlist } from "@/lib/storage/wishlist-store";
import {
  ManualProductInputSchema,
  ProductSchema,
  type Product,
  type RetailerOffer,
} from "@/lib/schemas/wishlist";
import { sanitizeText, sanitizeUrl } from "@/lib/security/sanitize";
import { downloadProductImage } from "@/lib/ai/images";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CreateFromDraftSchema = z.object({
  draft: z.object({
    name: z.string().min(1),
    description: z.string().nullable().optional(),
    brand: z.string().nullable().optional(),
    modelNumber: z.string().nullable().optional(),
    upc: z.string().nullable().optional(),
    category: ManualProductInputSchema.shape.category,
    preferredColor: z.string().nullable().optional(),
    preferredSize: z.string().nullable().optional(),
    preferredVariation: z.string().nullable().optional(),
    originalPrice: z.number().nonnegative().nullable().optional(),
    imageUrl: z.string().nullable().optional(),
    sourceUrl: z.string().nullable().optional(),
    priority: ManualProductInputSchema.shape.priority.optional(),
    isTopWish: z.boolean().optional(),
    offers: z
      .array(
        z.object({
          retailer: z.string(),
          price: z.number().nonnegative().nullable(),
          shipping: z.number().nonnegative().nullable(),
          url: z.string().nullable(),
          inStock: z.boolean().nullable(),
          condition: z.enum(["new", "used", "refurbished", "unknown"]).default("new"),
          matchConfidence: z.enum(["high", "medium", "low", "unverified"]).default("unverified"),
          notes: z.string().nullable().optional(),
          isPreferred: z.boolean().optional(),
        }),
      )
      .optional()
      .default([]),
  }),
});

function nowIso() {
  return new Date().toISOString();
}

export async function POST(request: Request) {
  const blocked = assertAdminAvailable();
  if (blocked) return blocked;

  try {
    const json: unknown = await request.json();
    const doc = await readWishlist();
    const now = nowIso();
    const id = createId("prod");

    let product: Product;

    if (json && typeof json === "object" && "draft" in json) {
      const { draft } = CreateFromDraftSchema.parse(json);
      const offers: RetailerOffer[] = [];
      for (const offer of draft.offers) {
        const url = sanitizeUrl(offer.url);
        if (!url) continue;
        offers.push({
          id: createId("offer"),
          retailer: sanitizeText(offer.retailer, 80),
          price: offer.price,
          shipping: offer.shipping,
          currency: "USD",
          url,
          inStock: offer.inStock,
          condition: offer.condition,
          matchConfidence: offer.matchConfidence,
          notes: offer.notes ? sanitizeText(offer.notes, 300) : null,
          retrievedAt: now,
          isPreferred: offer.isPreferred ?? false,
        });
      }

      let imageUrl = sanitizeUrl(draft.imageUrl) ?? draft.imageUrl;
      if (imageUrl && imageUrl.startsWith("http")) {
        imageUrl = (await downloadProductImage(imageUrl, id)) ?? imageUrl;
      }

      product = ProductSchema.parse({
        id,
        name: sanitizeText(draft.name, 200),
        description: sanitizeText(draft.description ?? "", 1000),
        imageUrl: imageUrl ?? null,
        category: draft.category,
        priority: draft.priority ?? (draft.isTopWish ? "top" : "medium"),
        isTopWish: draft.isTopWish ?? false,
        preferredColor: draft.preferredColor ? sanitizeText(draft.preferredColor, 80) : null,
        preferredSize: draft.preferredSize ? sanitizeText(draft.preferredSize, 80) : null,
        preferredVariation: draft.preferredVariation
          ? sanitizeText(draft.preferredVariation, 120)
          : null,
        brand: draft.brand ? sanitizeText(draft.brand, 80) : null,
        modelNumber: draft.modelNumber ? sanitizeText(draft.modelNumber, 80) : null,
        upc: draft.upc ? sanitizeText(draft.upc, 32) : null,
        originalPrice: draft.originalPrice ?? null,
        displayOrder: doc.products.length,
        sourceUrl: sanitizeUrl(draft.sourceUrl),
        offers,
        lastCheckedAt: offers.length ? now : null,
        isDemo: false,
        createdAt: now,
        updatedAt: now,
      });
    } else {
      const input = ManualProductInputSchema.parse(json);
      let imageUrl = input.imageUrl ?? null;
      if (imageUrl && imageUrl.startsWith("http")) {
        imageUrl = (await downloadProductImage(imageUrl, id)) ?? imageUrl;
      }

      product = ProductSchema.parse({
        id,
        name: sanitizeText(input.name, 200),
        description: sanitizeText(input.description ?? "", 1000),
        imageUrl,
        category: input.category,
        priority: input.priority,
        isTopWish: input.isTopWish,
        preferredColor: input.preferredColor ?? null,
        preferredSize: input.preferredSize ?? null,
        preferredVariation: input.preferredVariation ?? null,
        brand: input.brand ?? null,
        modelNumber: input.modelNumber ?? null,
        upc: input.upc ?? null,
        originalPrice: input.originalPrice ?? null,
        displayOrder: input.displayOrder ?? doc.products.length,
        sourceUrl: sanitizeUrl(input.sourceUrl),
        offers: [],
        lastCheckedAt: null,
        isDemo: false,
        createdAt: now,
        updatedAt: now,
      });
    }

    doc.products.push(product);
    const saved = await writeWishlist(doc);
    return NextResponse.json({ ok: true, product, wishlist: saved });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create product" },
      { status: 400 },
    );
  }
}

export async function DELETE(request: Request) {
  const blocked = assertAdminAvailable();
  if (blocked) return blocked;

  try {
    const { searchParams } = new URL(request.url);
    const mode = searchParams.get("mode");
    const doc = await readWishlist();

    if (mode === "demo") {
      doc.products = doc.products.filter((p) => !p.isDemo);
      const saved = await writeWishlist(doc);
      return NextResponse.json({ ok: true, wishlist: saved });
    }

    return NextResponse.json({ error: "Specify mode=demo or use /api/products/[id]" }, { status: 400 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to delete products" },
      { status: 400 },
    );
  }
}
