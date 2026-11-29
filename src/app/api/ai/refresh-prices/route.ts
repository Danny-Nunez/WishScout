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
  productIds: z.array(z.string().min(1)).min(1).max(10),
});

export async function POST(request: Request) {
  const blocked = assertAdminAvailable();
  if (blocked) return blocked;

  try {
    const { productIds } = BodySchema.parse(await request.json());
    const doc = await readWishlist();
    const results: Array<{ productId: string; ok: boolean; error?: string }> = [];

    for (const productId of productIds) {
      const index = doc.products.findIndex((p) => p.id === productId);
      if (index < 0) {
        results.push({ productId, ok: false, error: "Not found" });
        continue;
      }

      try {
        const product = doc.products[index];
        const found = await findOffersForProduct({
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
        const offers = found.offers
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

        if (offers.length === 0) {
          results.push({
            productId,
            ok: false,
            error: "No verified offers returned",
          });
          continue;
        }

        doc.products[index] = {
          ...product,
          offers: offers as typeof product.offers,
          lastCheckedAt: now,
          updatedAt: now,
        };
        results.push({ productId, ok: true });
      } catch (error) {
        results.push({
          productId,
          ok: false,
          error: error instanceof Error ? error.message : "Refresh failed",
        });
        if (error instanceof BudgetExceededError) break;
      }
    }

    const saved = await writeWishlist(doc);
    return NextResponse.json({ ok: true, results, wishlist: saved });
  } catch (error) {
    const status = error instanceof BudgetExceededError ? 402 : 400;
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Price refresh failed" },
      { status },
    );
  }
}
