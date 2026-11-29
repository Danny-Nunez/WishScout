import { NextResponse } from "next/server";
import { z } from "zod";
import { assertAdminAvailable } from "@/lib/security/admin-guard";
import { BudgetExceededError } from "@/lib/ai/client";
import { extractFromDescription } from "@/lib/ai/operations";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BodySchema = z.object({
  description: z.string().min(3).max(1500),
});

export async function POST(request: Request) {
  const blocked = assertAdminAvailable();
  if (blocked) return blocked;

  try {
    const { description } = BodySchema.parse(await request.json());
    const result = await extractFromDescription(description);
    return NextResponse.json({
      ok: true,
      draft: result.draft,
      usage: result.usage,
      message: "Review the AI draft before saving.",
    });
  } catch (error) {
    const status = error instanceof BudgetExceededError ? 402 : 400;
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Text extraction failed" },
      { status },
    );
  }
}
