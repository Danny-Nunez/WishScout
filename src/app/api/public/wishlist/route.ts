import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { WishlistDocumentSchema } from "@/lib/schemas/wishlist";
import { buildPublicWishlistDocument } from "@/lib/services/publish";
import { getPrimaryWishlist, getWishlistBySlug } from "@/lib/services/wishlist";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function loadJsonFallback(slug: string | null) {
  const candidates = slug
    ? [
        path.join(process.cwd(), "data", "lists", `${slug}.json`),
        path.join(process.cwd(), "public", "data", "lists", `${slug}.json`),
        path.join(process.cwd(), "data", "wishlists", `${slug}.json`),
        path.join(process.cwd(), "public", "data", "wishlists", `${slug}.json`),
        path.join(process.cwd(), "data", "wishlist.json"),
      ]
    : [path.join(process.cwd(), "data", "wishlist.json")];
  for (const filePath of candidates) {
    try {
      const raw = await readFile(filePath, "utf8");
      return WishlistDocumentSchema.parse(JSON.parse(raw));
    } catch {
      // try next
    }
  }
  throw new Error("Wishlist snapshot not found");
}

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug")?.trim() || null;
  try {
    const wishlist = slug
      ? await getWishlistBySlug(slug)
      : await getPrimaryWishlist();
    if (!wishlist || !wishlist.isPublic) {
      throw new Error("Wishlist not found");
    }
    const doc = await buildPublicWishlistDocument(wishlist.id);
    return NextResponse.json(doc, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    try {
      const doc = await loadJsonFallback(slug);
      return NextResponse.json(doc, {
        headers: { "Cache-Control": "no-store" },
      });
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : "Failed to load wishlist" },
        { status: 500 },
      );
    }
  }
}
