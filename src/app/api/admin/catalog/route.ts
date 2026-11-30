import { NextResponse } from "next/server";
import { z } from "zod";
import { isSessionResponse, requireAdminSession } from "@/lib/auth/request";
import { downloadProductImage } from "@/lib/ai/images";
import { getRepositories } from "@/lib/repositories";
import {
  CatalogProductSchema,
  newId,
  nowIso,
} from "@/lib/schemas/collections";
import { CategorySchema } from "@/lib/schemas/wishlist";
import { publishAllPublicWishlists } from "@/lib/services/publish";
import { sanitizeProductDescription, sanitizeUrl } from "@/lib/security/sanitize";
import { retailerFromUrl } from "@/lib/url/retailer-from-url";
import {
  addProductToWishlist,
  resolveActiveWishlist,
} from "@/lib/services/wishlist";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function sortProductsNewestFirst<T extends { createdAt: string }>(products: T[]): T[] {
  return [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function GET(request: Request) {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;
  const repos = getRepositories();
  const wishlist = await resolveActiveWishlist(
    new URL(request.url).searchParams.get("wishlistId"),
  );
  const products = sortProductsNewestFirst(await repos.products.list());
  const offers = await repos.productOffers.list();
  const wishlistItems = (await repos.wishlistItems.list()).filter(
    (item) => item.wishlistId === wishlist.id,
  );
  const preferredSizes: Record<string, string | null> = {};
  const preferredColors: Record<string, string | null> = {};
  for (const item of wishlistItems) {
    preferredSizes[item.productId] = item.preferredSize ?? null;
    preferredColors[item.productId] = item.preferredColor ?? null;
  }
  return NextResponse.json({
    products,
    offers,
    preferredSizes,
    preferredColors,
    wishlistId: wishlist.id,
    wishlistTitle: wishlist.title,
  });
}

export async function POST(request: Request) {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;

  try {
    const body = z
      .object({
        name: z.string().min(1),
        description: z.string().optional().default(""),
        category: CategorySchema,
        imageUrl: z.string().nullable().optional(),
        brand: z.string().nullable().optional(),
        originalPrice: z.number().nonnegative().nullable().optional(),
        sourceUrl: z
          .union([z.string().url(), z.literal(""), z.null()])
          .optional()
          .transform((value) => (value ? value : null)),
        preferredSize: z
          .union([z.string().trim().max(40), z.literal(""), z.null()])
          .optional()
          .transform((value) => (value ? value : null)),
        preferredColor: z
          .union([z.string().trim().max(80), z.literal(""), z.null()])
          .optional()
          .transform((value) => (value ? value : null)),
        addToWishlist: z.boolean().optional().default(true),
        wishlistId: z.string().uuid().optional(),
      })
      .parse(await request.json());

    const stamp = nowIso();
    const id = newId();
    let imageUrl = body.imageUrl ?? null;
    if (imageUrl?.startsWith("http")) {
      imageUrl = (await downloadProductImage(imageUrl, id)) ?? sanitizeUrl(imageUrl);
    } else if (imageUrl && !imageUrl.startsWith("/")) {
      imageUrl = sanitizeUrl(imageUrl);
    }

    const sourceUrl = sanitizeUrl(body.sourceUrl) ?? body.sourceUrl ?? null;
    const product = CatalogProductSchema.parse({
      id,
      name: body.name,
      description: sanitizeProductDescription(body.description),
      imageUrl,
      category: body.category,
      brand: body.brand ?? null,
      modelNumber: null,
      upc: null,
      originalPrice: body.originalPrice ?? null,
      sourceUrl,
      recommendedAgeMin: null,
      recommendedAgeMax: null,
      interests: [],
      isDemo: false,
      approved: true,
      lastCheckedAt: null,
      createdAt: stamp,
      updatedAt: stamp,
    });

    let saved = product;
    let addedToWishlist = false;

    if (body.addToWishlist) {
      const wishlist = await resolveActiveWishlist(body.wishlistId);
      const offers =
        sourceUrl != null
          ? [
              {
                retailer: retailerFromUrl(
                  sourceUrl,
                  body.brand?.trim() || "Online retailer",
                ),
                price: body.originalPrice ?? null,
                shipping: null,
                currency: "USD" as const,
                url: sourceUrl,
                inStock: null,
                condition: "new" as const,
                matchConfidence: "unverified" as const,
                notes: "Added from product catalog URL",
                isPreferred: true,
                approved: true,
                retrievedAt: stamp,
              },
            ]
          : [];
      const view = await addProductToWishlist({
        wishlistId: wishlist.id,
        product,
        offers,
        preferredSize: body.preferredSize,
        preferredColor: body.preferredColor,
      });
      saved = view.product;
      addedToWishlist = true;
    } else {
      saved = await getRepositories().products.upsert(product);
      try {
        await publishAllPublicWishlists();
      } catch (publishError) {
        console.error("[catalog.create] publish failed", publishError);
      }
    }

    return NextResponse.json({ ok: true, product: saved, addedToWishlist });
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? error.issues.map((issue) => issue.message).join("; ") || "Invalid product data"
        : error instanceof Error
          ? error.message
          : "Create failed";
    console.error("[catalog.create]", message, error);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;
  try {
    const body = z
      .object({
        id: z.string().uuid(),
        patch: CatalogProductSchema.partial(),
        preferredSize: z
          .union([z.string().trim().max(40), z.literal(""), z.null()])
          .optional()
          .transform((value) => (value === undefined ? undefined : value ? value : null)),
        preferredColor: z
          .union([z.string().trim().max(80), z.literal(""), z.null()])
          .optional()
          .transform((value) => (value === undefined ? undefined : value ? value : null)),
      })
      .parse(await request.json());
    const repos = getRepositories();
    const current = await repos.products.getById(body.id);
    if (!current) return NextResponse.json({ error: "Not found" }, { status: 404 });

    let imageUrl = body.patch.imageUrl === undefined ? current.imageUrl : body.patch.imageUrl;
    if (typeof imageUrl === "string" && imageUrl.startsWith("http")) {
      imageUrl =
        (await downloadProductImage(imageUrl, current.id)) ?? sanitizeUrl(imageUrl) ?? imageUrl;
    }

    const nextSourceUrl =
      body.patch.sourceUrl === undefined
        ? current.sourceUrl
        : sanitizeUrl(body.patch.sourceUrl) ?? body.patch.sourceUrl;
    const sourceUrlChanged =
      body.patch.sourceUrl !== undefined &&
      (nextSourceUrl ?? null) !== (current.sourceUrl ?? null);

    const product = CatalogProductSchema.parse({
      ...current,
      ...body.patch,
      description:
        body.patch.description === undefined
          ? current.description
          : sanitizeProductDescription(body.patch.description),
      imageUrl,
      sourceUrl: nextSourceUrl,
      id: current.id,
      createdAt: current.createdAt,
      updatedAt: nowIso(),
    });
    await repos.products.upsert(product);

    // Public buy links use the preferred offer URL, not products.source_url.
    // Keep that offer in sync when the catalog product URL is edited.
    if (sourceUrlChanged && nextSourceUrl) {
      const stamp = nowIso();
      const offers = (await repos.productOffers.list()).filter(
        (offer) => offer.productId === product.id,
      );
      const preferred =
        offers.find((offer) => offer.isPreferred && offer.condition === "new") ??
        offers.find((offer) => offer.condition === "new") ??
        offers.find((offer) => offer.isPreferred) ??
        offers[0] ??
        null;
      const retailer = retailerFromUrl(
        nextSourceUrl,
        product.brand?.trim() || preferred?.retailer || "Online retailer",
      );

      if (preferred) {
        await repos.productOffers.upsert({
          ...preferred,
          url: nextSourceUrl,
          retailer,
          isPreferred: true,
          updatedAt: stamp,
        });
        for (const offer of offers) {
          if (offer.id === preferred.id || !offer.isPreferred) continue;
          await repos.productOffers.upsert({
            ...offer,
            isPreferred: false,
            updatedAt: stamp,
          });
        }
      } else {
        await repos.productOffers.upsert({
          id: newId(),
          productId: product.id,
          retailer,
          price: product.originalPrice ?? null,
          shipping: null,
          currency: "USD",
          url: nextSourceUrl,
          inStock: null,
          condition: "new",
          matchConfidence: "unverified",
          notes: "Updated from product catalog URL",
          isPreferred: true,
          approved: true,
          retrievedAt: stamp,
          createdAt: stamp,
          updatedAt: stamp,
        });
      }
    }

    if (body.preferredSize !== undefined || body.preferredColor !== undefined) {
      const items = await repos.wishlistItems.list();
      const active = await resolveActiveWishlist(
        new URL(request.url).searchParams.get("wishlistId"),
      );
      for (const item of items.filter(
        (row) => row.productId === product.id && row.wishlistId === active.id,
      )) {
        await repos.wishlistItems.upsert({
          ...item,
          preferredSize:
            body.preferredSize !== undefined ? body.preferredSize : item.preferredSize,
          preferredColor:
            body.preferredColor !== undefined ? body.preferredColor : item.preferredColor,
          updatedAt: nowIso(),
        });
      }
    }

    try {
      await publishAllPublicWishlists();
    } catch (publishError) {
      console.error("[catalog.patch] publish failed", publishError);
    }
    return NextResponse.json({
      ok: true,
      product,
      preferredSize: body.preferredSize ?? null,
      preferredColor: body.preferredColor ?? null,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Update failed" },
      { status: 400 },
    );
  }
}

export async function DELETE(request: Request) {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;
  try {
    const id = z.string().uuid().parse(new URL(request.url).searchParams.get("id"));
    const repos = getRepositories();
    await repos.products.delete(id);
    const offers = await repos.productOffers.list();
    for (const offer of offers.filter((o) => o.productId === id)) {
      await repos.productOffers.delete(offer.id);
    }
    const items = await repos.wishlistItems.list();
    for (const item of items.filter((i) => i.productId === id)) {
      await repos.wishlistItems.delete(item.id);
    }
    await publishAllPublicWishlists();
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Delete failed" },
      { status: 400 },
    );
  }
}
