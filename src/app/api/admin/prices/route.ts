import { NextResponse } from "next/server";
import { z } from "zod";
import { isSessionResponse, requireAdminSession } from "@/lib/auth/request";
import { getRepositories } from "@/lib/repositories";
import { BudgetExceededError } from "@/lib/ai/client";
import { publishAllPublicWishlists } from "@/lib/services/publish";
import { pingProductLivePrice } from "@/lib/services/ping-product-price";
import { resolveActiveWishlist } from "@/lib/services/wishlist";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;
  const [products, offers, history] = await Promise.all([
    getRepositories().products.list(),
    getRepositories().productOffers.list(),
    getRepositories().priceHistory.list(),
  ]);
  return NextResponse.json({
    products,
    offers,
    history: history.sort((a, b) => b.observedAt.localeCompare(a.observedAt)).slice(0, 100),
  });
}

export async function POST(request: Request) {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;

  try {
    const body = z
      .object({
        productIds: z.array(z.string().uuid()).max(20).optional(),
        /** Ping every product currently on the active wishlist */
        wishlistOnly: z.boolean().optional().default(false),
        wishlistId: z.string().uuid().optional(),
        allowAiFallback: z.boolean().optional().default(true),
      })
      .parse(await request.json());

    const repos = getRepositories();
    let productIds = body.productIds ?? [];

    if (body.wishlistOnly || productIds.length === 0) {
      const wishlist = await resolveActiveWishlist(body.wishlistId);
      const items = (await repos.wishlistItems.list()).filter(
        (item) => item.wishlistId === wishlist.id,
      );
      productIds = items.map((item) => item.productId);
    }

    productIds = [...new Set(productIds)].slice(0, 20);
    if (productIds.length === 0) {
      return NextResponse.json({ error: "No products to refresh" }, { status: 400 });
    }

    const results = [];
    for (const productId of productIds) {
      const product = await repos.products.getById(productId);
      if (!product) {
        results.push({
          productId,
          ok: false,
          salePrice: null,
          listPrice: null,
          retailer: null,
          source: "none" as const,
          error: "Not found",
        });
        continue;
      }
      try {
        const ping = await pingProductLivePrice(product, {
          allowAiFallback: body.allowAiFallback,
        });
        results.push(ping);
        if (ping.error?.includes("budget") || ping.error?.includes("Budget")) break;
      } catch (error) {
        results.push({
          productId,
          ok: false,
          salePrice: null,
          listPrice: null,
          retailer: null,
          source: "none" as const,
          error: error instanceof Error ? error.message : "Refresh failed",
        });
        if (error instanceof BudgetExceededError) break;
      }
    }

    try {
      await publishAllPublicWishlists();
    } catch (publishError) {
      console.error("[prices.refresh] publish failed", publishError);
    }

    return NextResponse.json({
      ok: true,
      results,
      refreshed: results.filter((row) => row.ok).length,
    });
  } catch (error) {
    const status = error instanceof BudgetExceededError ? 402 : 400;
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Price refresh failed" },
      { status },
    );
  }
}
