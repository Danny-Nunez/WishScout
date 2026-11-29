import { NextResponse } from "next/server";
import { z } from "zod";
import { isSessionResponse, requireAdminSession } from "@/lib/auth/request";
import { BudgetExceededError } from "@/lib/ai/client";
import { previewCatalogProductFromUrl } from "@/lib/services/catalog-from-url";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;

  try {
    const body = z
      .object({
        url: z
          .string()
          .trim()
          .min(1)
          .transform((value) =>
            /^https?:\/\//i.test(value) ? value : `https://${value}`,
          )
          .pipe(z.string().url()),
      })
      .parse(await request.json());
    const draft = await previewCatalogProductFromUrl(body.url);
    return NextResponse.json({ ok: true, draft });
  } catch (error) {
    const status = error instanceof BudgetExceededError ? 402 : 400;
    const message =
      error instanceof z.ZodError
        ? "Enter a valid product URL (include https://)."
        : error instanceof Error
          ? error.message
          : "Could not read product URL";
    return NextResponse.json({ error: message }, { status });
  }
}
