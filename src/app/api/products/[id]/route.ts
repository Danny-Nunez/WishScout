import { NextResponse } from "next/server";
import { z } from "zod";
import { assertAdminAvailable } from "@/lib/security/admin-guard";
import { createId, readWishlist, writeWishlist } from "@/lib/storage/wishlist-store";
import {
  CategorySchema,
  PrioritySchema,
  ProductSchema,
  RetailerOfferSchema,
} from "@/lib/schemas/wishlist";
import { sanitizeText, sanitizeUrl } from "@/lib/security/sanitize";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ProductPatchSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  description: z.string().max(1000).optional(),
  imageUrl: z.string().nullable().optional(),
  category: CategorySchema.optional(),
  priority: PrioritySchema.optional(),
  isTopWish: z.boolean().optional(),
  preferredColor: z.string().nullable().optional(),
  preferredSize: z.string().nullable().optional(),
  preferredVariation: z.string().nullable().optional(),
  brand: z.string().nullable().optional(),
  modelNumber: z.string().nullable().optional(),
  upc: z.string().nullable().optional(),
  originalPrice: z.number().nonnegative().nullable().optional(),
  displayOrder: z.number().int().nonnegative().optional(),
  sourceUrl: z.string().nullable().optional(),
  offers: z.array(RetailerOfferSchema).optional(),
  lastCheckedAt: z.string().datetime().nullable().optional(),
});

const ReorderSchema = z.object({
  orderedIds: z.array(z.string().min(1)).min(1),
});

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  const blocked = assertAdminAvailable();
  if (blocked) return blocked;

  try {
    const { id } = await context.params;
    const body: unknown = await request.json();

    if (id === "reorder") {
      const { orderedIds } = ReorderSchema.parse(body);
      const doc = await readWishlist();
      const map = new Map(doc.products.map((p) => [p.id, p]));
      const reordered = orderedIds
        .map((productId, index) => {
          const product = map.get(productId);
          if (!product) return null;
          return { ...product, displayOrder: index, updatedAt: new Date().toISOString() };
        })
        .filter(Boolean);
      const remaining = doc.products.filter((p) => !orderedIds.includes(p.id));
      doc.products = [...reordered, ...remaining.map((p, i) => ({
        ...p,
        displayOrder: orderedIds.length + i,
      }))] as typeof doc.products;
      const saved = await writeWishlist(doc);
      return NextResponse.json({ ok: true, wishlist: saved });
    }

    const patch = ProductPatchSchema.parse(body);
    const doc = await readWishlist();
    const index = doc.products.findIndex((p) => p.id === id);
    if (index < 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const current = doc.products[index];
    const updated = ProductSchema.parse({
      ...current,
      ...patch,
      name: patch.name ? sanitizeText(patch.name, 200) : current.name,
      description:
        patch.description !== undefined
          ? sanitizeText(patch.description, 1000)
          : current.description,
      imageUrl:
        patch.imageUrl === undefined
          ? current.imageUrl
          : patch.imageUrl?.startsWith("/")
            ? patch.imageUrl
            : sanitizeUrl(patch.imageUrl),
      sourceUrl:
        patch.sourceUrl === undefined ? current.sourceUrl : sanitizeUrl(patch.sourceUrl),
      offers: patch.offers ?? current.offers,
      updatedAt: new Date().toISOString(),
    });

    doc.products[index] = updated;
    const saved = await writeWishlist(doc);
    return NextResponse.json({ ok: true, product: updated, wishlist: saved });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update product" },
      { status: 400 },
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const blocked = assertAdminAvailable();
  if (blocked) return blocked;

  try {
    const { id } = await context.params;
    const doc = await readWishlist();
    const next = doc.products.filter((p) => p.id !== id);
    if (next.length === doc.products.length) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    doc.products = next.map((p, index) => ({ ...p, displayOrder: index }));
    const saved = await writeWishlist(doc);
    return NextResponse.json({ ok: true, wishlist: saved });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to delete product" },
      { status: 400 },
    );
  }
}

/** Helper used by offer editing endpoints via PATCH body.offers */
export function ensureOfferIds(
  offers: z.infer<typeof RetailerOfferSchema>[],
): z.infer<typeof RetailerOfferSchema>[] {
  return offers.map((offer) => ({
    ...offer,
    id: offer.id || createId("offer"),
  }));
}
