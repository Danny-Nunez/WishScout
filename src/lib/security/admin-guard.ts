import { NextResponse } from "next/server";

/**
 * Admin is available in local dev, or in production when ALLOW_ADMIN=true
 * (required on Vercel). Optional static export builds stash these routes.
 */
export function assertAdminAvailable(): NextResponse | null {
  if (process.env.NODE_ENV === "production" && process.env.ALLOW_ADMIN !== "true") {
    return NextResponse.json(
      {
        error: "Admin APIs are unavailable in production.",
        hint: "Set ALLOW_ADMIN=true in the host environment (e.g. Vercel) and redeploy.",
      },
      { status: 403 },
    );
  }
  return null;
}

export function isLocalDev(): boolean {
  return process.env.NODE_ENV !== "production" || process.env.ALLOW_ADMIN === "true";
}
