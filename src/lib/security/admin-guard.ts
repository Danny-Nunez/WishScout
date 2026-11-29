import { NextResponse } from "next/server";

/**
 * Admin APIs are local-development only. Static production builds exclude
 * these routes entirely; this guard is defense-in-depth for `next start`.
 */
export function assertAdminAvailable(): NextResponse | null {
  if (process.env.NODE_ENV === "production" && process.env.ALLOW_ADMIN !== "true") {
    return NextResponse.json(
      {
        error: "Admin APIs are unavailable in production.",
        hint: "Run the app with `npm run dev` on localhost to manage the wishlist.",
      },
      { status: 403 },
    );
  }
  return null;
}

export function isLocalDev(): boolean {
  return process.env.NODE_ENV !== "production" || process.env.ALLOW_ADMIN === "true";
}
