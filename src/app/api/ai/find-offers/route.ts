import { NextResponse } from "next/server";
import { z } from "zod";
import { assertAdminAvailable } from "@/lib/security/admin-guard";
import { BudgetExceededError } from "@/lib/ai/client";
import { findOffersForProduct } from "@/lib/ai/operations";
import { createId, readWishlist, writeWishlist } from "@/lib/storage/wishlist-store";
import { sanitizeText, sanitizeUrl } from "@/lib/security/sanitize";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BodySchema = z.object({
  productId: z.string().min(1),
  save: z.boolean().optional().default(false),
});

export async function POST(request: Request) {
  const blocked = assertAdminAvailable();
  if (blocked) return blocked;

  try {
    const { productId, save } = BodySchema.parse(await request.json());
    const doc = await readWishlist();
    const product = doc.products.find((p) => p.id === productId);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const result = await findOffersForProduct({
      name: product.name,
      brand: product.brand,
      modelNumber: product.modelNumber,
      upc: product.upc,
      preferredColor: product.preferredColor,
      preferredSize: product.preferredSize,
      preferredVariation: product.preferredVariation,
      sourceUrl: product.sourceUrl,
    });

    const now = new Date().toISOString();
    const offers = result.offers
      .map((offer) => {
        const url = sanitizeUrl(offer.url);
        if (!url) return null;
        return {
          id: createId("offer"),
          retailer: sanitizeText(offer.retailer, 80),
          price: offer.price,
          shipping: offer.shipping,
          currency: "USD" as const,
          url,
          inStock: offer.inStock,
          condition: offer.condition,
          matchConfidence: offer.matchConfidence,
          notes: offer.notes ? sanitizeText(offer.notes, 300) : null,
          retrievedAt: now,
          isPreferred: false,
        };
      })
      .filter(Boolean);

    if (save) {
      const index = doc.products.findIndex((p) => p.id === productId);
      doc.products[index] = {
        ...product,
        offers: offers as typeof product.offers,
        lastCheckedAt: now,
        updatedAt: now,
      };
      const saved = await writeWishlist(doc);
      return NextResponse.json({
        ok: true,
        offers,
        warnings: result.warnings,
        usage: result.usage,
        wishlist: saved,
      });
    }

    return NextResponse.json({
      ok: true,
      offers,
      warnings: result.warnings,
      usage: result.usage,
      message: "Review offers before saving.",
    });
  } catch (error) {
    const status = error instanceof BudgetExceededError ? 402 : 400;
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Offer search failed" },
      { status },
    );
  }
}
