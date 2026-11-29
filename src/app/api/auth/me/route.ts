import { NextResponse } from "next/server";
import { isSessionResponse, requireAdminSession } from "@/lib/auth/request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;
  return NextResponse.json({ ok: true, username: session.username });
}
