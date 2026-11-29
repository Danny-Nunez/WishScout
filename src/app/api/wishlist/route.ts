import { NextResponse } from "next/server";
import { assertAdminAvailable } from "@/lib/security/admin-guard";
import { readWishlist, writeWishlist } from "@/lib/storage/wishlist-store";
import { WishlistDocumentSchema } from "@/lib/schemas/wishlist";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const doc = await readWishlist();
    return NextResponse.json(doc);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to read wishlist" },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  const blocked = assertAdminAvailable();
  if (blocked) return blocked;

  try {
    const body: unknown = await request.json();
    const parsed = WishlistDocumentSchema.parse(body);
    const saved = await writeWishlist(parsed);
    return NextResponse.json({ ok: true, wishlist: saved });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to save wishlist" },
      { status: 400 },
    );
  }
}
