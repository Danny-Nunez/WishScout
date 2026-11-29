import { cookies } from "next/headers";

export const ACTIVE_WISHLIST_COOKIE = "ws_active_wishlist";

export async function getActiveWishlistIdFromCookie(): Promise<string | null> {
  const jar = await cookies();
  const value = jar.get(ACTIVE_WISHLIST_COOKIE)?.value?.trim();
  return value || null;
}

export function activeWishlistCookieOptions(wishlistId: string) {
  return {
    name: ACTIVE_WISHLIST_COOKIE,
    value: wishlistId,
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    secure: process.env.NODE_ENV === "production",
  };
}
