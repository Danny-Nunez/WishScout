import { NextResponse } from "next/server";
import { isSessionResponse, requireAdminSession } from "@/lib/auth/request";
import { getBudgetSnapshot } from "@/lib/ai/budget";
import { getRepositories } from "@/lib/repositories";
import {
  listWishlistsWithProfiles,
  resolveActiveWishlist,
} from "@/lib/services/wishlist";
import { nowIso } from "@/lib/schemas/collections";
import { z } from "zod";
import { publishWishlistSnapshot } from "@/lib/services/publish";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;

  const wishlistId = new URL(request.url).searchParams.get("wishlistId");
  const budget = await getBudgetSnapshot();
  const wishlist = await resolveActiveWishlist(wishlistId);
  const profile = await getRepositories().profiles.getById(wishlist.profileId);
  const recommendationCount = (await getRepositories().recommendations.list()).length;
  const lists = await listWishlistsWithProfiles();

  return NextResponse.json({
    budget,
    openaiConfigured: Boolean(process.env.OPENAI_API_KEY),
    model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
    monthlyBudgetUsd: Number(process.env.AI_MONTHLY_BUDGET_USD ?? "1"),
    recommendationRunsCached: recommendationCount,
    wishlist,
    profile,
    lists,
  });
}

export async function PATCH(request: Request) {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;

  try {
    const body = z
      .object({
        wishlistId: z.string().uuid().optional(),
        profile: z
          .object({
            displayName: z.string().min(1).max(80).optional(),
            welcomeMessage: z.string().max(500).optional(),
            profileImageUrl: z.string().nullable().optional(),
            ageNote: z.string().nullable().optional(),
            ageYears: z.number().int().positive().nullable().optional(),
            genderPreference: z
              .enum(["girl", "boy", "unisex", "unspecified"])
              .optional(),
          })
          .optional(),
        wishlist: z
          .object({
            title: z.string().min(1).optional(),
            subtitle: z.string().nullable().optional(),
            shareTitle: z.string().min(1).optional(),
            showDemoBadge: z.boolean().optional(),
            slug: z.string().min(1).max(80).optional(),
          })
          .optional(),
      })
      .parse(await request.json());

    const repos = getRepositories();
    const wishlist = await resolveActiveWishlist(body.wishlistId);
    const profile = await repos.profiles.getById(wishlist.profileId);
    if (!profile) throw new Error("Profile missing");

    if (body.profile) {
      await repos.profiles.upsert({
        ...profile,
        ...body.profile,
        updatedAt: nowIso(),
      });
    }
    if (body.wishlist) {
      let nextSlug = wishlist.slug;
      if (body.wishlist.slug && body.wishlist.slug !== wishlist.slug) {
        const taken = (await repos.wishlists.list()).some(
          (w) => w.id !== wishlist.id && w.slug === body.wishlist!.slug,
        );
        if (taken) throw new Error("That URL slug is already in use");
        nextSlug = body.wishlist.slug;
      }
      await repos.wishlists.upsert({
        ...wishlist,
        ...body.wishlist,
        slug: nextSlug,
        updatedAt: nowIso(),
      });
    }

    await publishWishlistSnapshot(wishlist.id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Settings update failed" },
      { status: 400 },
    );
  }
}
