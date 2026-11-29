import { readFile } from "node:fs/promises";
import path from "node:path";
import { WishlistDocumentSchema, type WishlistDocument } from "@/lib/schemas/wishlist";
import { WishlistPage } from "@/components/public/WishlistPage";

async function loadWishlist(): Promise<WishlistDocument> {
  const filePath = path.join(process.cwd(), "data", "wishlist.json");
  const raw = await readFile(filePath, "utf8");
  return WishlistDocumentSchema.parse(JSON.parse(raw));
}

export default async function HomePage() {
  const wishlist = await loadWishlist();
  return <WishlistPage initialData={wishlist} />;
}
