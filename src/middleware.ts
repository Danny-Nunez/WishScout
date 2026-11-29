import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { COOKIE_NAME, verifySessionToken } from "@/lib/auth/session";

function normalizePathname(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

export async function middleware(request: NextRequest) {
  const pathname = normalizePathname(request.nextUrl.pathname);

  const isAdminPage = pathname.startsWith("/admin");
  const isLogin = pathname === "/admin/login";
  const isApi = pathname.startsWith("/api/");
  const isAuthApi =
    pathname.startsWith("/api/auth/login") ||
    pathname.startsWith("/api/auth/logout") ||
    pathname.startsWith("/api/auth/me");
  const isPublicWishlistGet =
    (pathname === "/api/wishlist" || pathname === "/api/public/wishlist") &&
    request.method === "GET";
  const isPublicReserveApi =
    pathname === "/api/public/reserve" && request.method === "POST";

  if (isPublicWishlistGet || isPublicReserveApi || isAuthApi || isLogin) {
    return NextResponse.next();
  }

  if (!isAdminPage && !isApi) {
    return NextResponse.next();
  }

  if (process.env.NODE_ENV === "production" && process.env.ALLOW_ADMIN !== "true") {
    if (isApi) {
      return NextResponse.json(
        { error: "Admin APIs are unavailable in production." },
        { status: 403 },
      );
    }
  }

  const token = request.cookies.get(COOKIE_NAME)?.value;
  const session = await verifySessionToken(token);
  if (!session) {
    if (isApi) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/:path*"],
};
