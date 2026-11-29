import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { assertAdminAvailable } from "@/lib/security/admin-guard";
import { COOKIE_NAME, verifySessionToken } from "@/lib/auth/session";

export async function requireAdminSession(): Promise<
  { username: string } | NextResponse
> {
  const blocked = assertAdminAvailable();
  if (blocked) return blocked;

  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  const session = await verifySessionToken(token);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return session;
}

export function isSessionResponse(
  value: { username: string } | NextResponse,
): value is NextResponse {
  return value instanceof NextResponse;
}
