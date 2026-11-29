import { NextResponse } from "next/server";
import { z } from "zod";
import { assertAdminAvailable } from "@/lib/security/admin-guard";
import { BudgetExceededError } from "@/lib/ai/client";
import { extractFromScreenshot } from "@/lib/ai/operations";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BodySchema = z.object({
  imageBase64: z.string().min(32),
  mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]),
  hint: z.string().max(500).optional(),
});

export async function POST(request: Request) {
  const blocked = assertAdminAvailable();
  if (blocked) return blocked;

  try {
    const body = BodySchema.parse(await request.json());
    if (body.imageBase64.length > 4_000_000) {
      return NextResponse.json({ error: "Screenshot too large" }, { status: 400 });
    }
    const result = await extractFromScreenshot(body);
    return NextResponse.json({
      ok: true,
      draft: result.draft,
      usage: result.usage,
      message: "Review the AI draft before saving.",
    });
  } catch (error) {
    const status = error instanceof BudgetExceededError ? 402 : 400;
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Screenshot extraction failed" },
      { status },
    );
  }
}
