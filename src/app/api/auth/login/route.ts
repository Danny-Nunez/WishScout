import { NextResponse } from "next/server";
import { z } from "zod";
import { assertAdminAvailable } from "@/lib/security/admin-guard";
import {
  createSessionToken,
  sessionCookieOptions,
  validateCredentials,
} from "@/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BodySchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

export async function POST(request: Request) {
  const blocked = assertAdminAvailable();
  if (blocked) return blocked;

  try {
    const body = BodySchema.parse(await request.json());
    if (!validateCredentials(body.username, body.password)) {
      return NextResponse.json({ error: "Invalid username or password" }, { status: 401 });
    }
    const token = await createSessionToken(body.username);
    const response = NextResponse.json({ ok: true, username: body.username });
    const cookie = sessionCookieOptions(token);
    response.cookies.set(cookie);
    return response;
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Login failed" },
      { status: 400 },
    );
  }
}
