import { NextResponse } from "next/server";
import { z } from "zod";
import { isSessionResponse, requireAdminSession } from "@/lib/auth/request";
import { activeWishlistCookieOptions } from "@/lib/auth/active-wishlist";
import { PrioritySchema } from "@/lib/schemas/wishlist";
import { getRepositories } from "@/lib/repositories";
import {
  createPersonWishlist,
  listWishlistViews,
  listWishlistsWithProfiles,
  releaseGift,
  removeWishlistItem,
  reorderWishlistItems,
  resolveActiveWishlist,
  updateWishlistItem,
} from "@/lib/services/wishlist";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;

  const wishlistId = new URL(request.url).searchParams.get("wishlistId");
  const wishlist = await resolveActiveWishlist(wishlistId);
  const profile = await getRepositories().profiles.getById(wishlist.profileId);
  const views = await listWishlistViews(wishlist.id);
  const lists = await listWishlistsWithProfiles();
  return NextResponse.json({
    wishlist,
    profile,
    items: views,
    lists,
  });
}

export async function POST(request: Request) {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;

  try {
    const body = z
      .object({
        action: z.enum(["create", "select"]).default("create"),
        wishlistId: z.string().uuid().optional(),
        displayName: z.string().min(1).max(80).optional(),
        welcomeMessage: z.string().max(500).optional(),
        profileImageUrl: z.string().nullable().optional(),
        ageNote: z.string().max(80).nullable().optional(),
        ageYears: z.number().int().positive().nullable().optional(),
        genderPreference: z
          .enum(["girl", "boy", "unisex", "unspecified"])
          .optional(),
        slug: z.string().min(1).max(80).optional(),
        title: z.string().min(1).max(120).optional(),
        subtitle: z.string().nullable().optional(),
      })
      .parse(await request.json());

    if (body.action === "select") {
      const wishlist = await resolveActiveWishlist(body.wishlistId);
      const response = NextResponse.json({ ok: true, wishlistId: wishlist.id });
      const cookie = activeWishlistCookieOptions(wishlist.id);
      response.cookies.set(cookie.name, cookie.value, cookie);
      return response;
    }

    const created = await createPersonWishlist({
      displayName: z.string().min(1).parse(body.displayName),
      welcomeMessage: body.welcomeMessage,
      profileImageUrl: body.profileImageUrl,
      ageNote: body.ageNote,
      ageYears: body.ageYears,
      genderPreference: body.genderPreference,
      slug: body.slug,
      title: body.title,
      subtitle: body.subtitle,
    });

    const response = NextResponse.json({
      ok: true,
      wishlist: created.wishlist,
      profile: created.profile,
      lists: await listWishlistsWithProfiles(),
    });
    const cookie = activeWishlistCookieOptions(created.wishlist.id);
    response.cookies.set(cookie.name, cookie.value, cookie);
    return response;
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not create list" },
      { status: 400 },
    );
  }
}

export async function PATCH(request: Request) {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;

  try {
    const body = (await request.json()) as {
      action?: string;
      itemId?: string;
      orderedItemIds?: string[];
      wishlistId?: string;
      patch?: unknown;
    };

    const wishlist = await resolveActiveWishlist(body.wishlistId);

    if (body.action === "reorder") {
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
      return NextResponse.json({
        ok: true,
        item,
        items: await listWishlistViews(wishlist.id),
      });
    }

    if (body.action === "remove") {
      const itemId = z.string().uuid().parse(body.itemId);
      await removeWishlistItem(itemId);
      return NextResponse.json({
        ok: true,
        items: await listWishlistViews(wishlist.id),
      });
    }

    if (body.action === "release") {
      const itemId = z.string().uuid().parse(body.itemId);
      await releaseGift({ itemId, wishlistId: wishlist.id });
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
