import { NextResponse } from "next/server";
import { z } from "zod";
import { assertAdminAvailable } from "@/lib/security/admin-guard";
import { BudgetExceededError } from "@/lib/ai/client";
import { extractFromUrl } from "@/lib/ai/operations";
import { rejectUnsafeUrl } from "@/lib/security/sanitize";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BodySchema = z.object({
  url: z.string().url(),
});

export async function POST(request: Request) {
  const blocked = assertAdminAvailable();
  if (blocked) return blocked;

  try {
    const { url } = BodySchema.parse(await request.json());
    rejectUnsafeUrl(url);
    const result = await extractFromUrl(url);
    return NextResponse.json({
      ok: true,
      draft: result.draft,
      meta: result.meta,
      usage: result.usage,
      message: "Review the AI draft before saving.",
    });
  } catch (error) {
    const status = error instanceof BudgetExceededError ? 402 : 400;
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "URL extraction failed" },
      { status },
    );
  }
}
