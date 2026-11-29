import { NextResponse } from "next/server";
import { z } from "zod";
import { isSessionResponse, requireAdminSession } from "@/lib/auth/request";
import { PrioritySchema } from "@/lib/schemas/wishlist";
import {
  getPrimaryWishlist,
  listWishlistViews,
  releaseGift,
  removeWishlistItem,
  reorderWishlistItems,
  updateWishlistItem,
} from "@/lib/services/wishlist";
import { getRepositories } from "@/lib/repositories";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;

  const wishlist = await getPrimaryWishlist();
  const profile = await getRepositories().profiles.getById(wishlist.profileId);
  const views = await listWishlistViews(wishlist.id);
  return NextResponse.json({ wishlist, profile, items: views });
}

export async function PATCH(request: Request) {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;

  try {
    const body = (await request.json()) as {
      action?: string;
      itemId?: string;
      orderedItemIds?: string[];
      patch?: unknown;
    };

    if (body.action === "reorder") {
      const wishlist = await getPrimaryWishlist();
      const orderedItemIds = z.array(z.string().uuid()).parse(body.orderedItemIds);
      await reorderWishlistItems(wishlist.id, orderedItemIds);
      return NextResponse.json({
        ok: true,
        items: await listWishlistViews(wishlist.id),
      });
    }

    if (body.action === "update") {
      const itemId = z.string().uuid().parse(body.itemId);
      const patch = z
        .object({
          priority: PrioritySchema.optional(),
          isTopWish: z.boolean().optional(),
          preferredColor: z.string().nullable().optional(),
          preferredSize: z.string().nullable().optional(),
          preferredVariation: z.string().nullable().optional(),
          notes: z.string().nullable().optional(),
        })
        .parse(body.patch ?? {});
      const item = await updateWishlistItem(itemId, patch);
      return NextResponse.json({ ok: true, item });
    }

    if (body.action === "remove") {
      const itemId = z.string().uuid().parse(body.itemId);
      await removeWishlistItem(itemId);
      const wishlist = await getPrimaryWishlist();
      return NextResponse.json({
        ok: true,
        items: await listWishlistViews(wishlist.id),
      });
    }

    if (body.action === "release") {
      const itemId = z.string().uuid().parse(body.itemId);
      await releaseGift({ itemId });
      const wishlist = await getPrimaryWishlist();
      return NextResponse.json({
        ok: true,
        items: await listWishlistViews(wishlist.id),
      });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Wishlist update failed" },
      { status: 400 },
    );
  }
}
