import { NextResponse } from "next/server";
import { z } from "zod";
import { isSessionResponse, requireAdminSession } from "@/lib/auth/request";
import { BudgetExceededError } from "@/lib/ai/client";
import { searchProductsOnWeb } from "@/lib/ai/product-search";
import { sanitizeText, sanitizeUrl } from "@/lib/security/sanitize";
import { isLikelyProductPageUrl } from "@/lib/url/retail-image";
import { JULIET_SHOPPING_PROFILE } from "@/lib/shopping/juliet-profile";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 120;

const ContextSchema = z
  .object({
    ageMin: z.number().int().nonnegative().optional(),
    ageMax: z.number().int().nonnegative().optional(),
    genderPreference: z.enum(["girl", "boy", "unisex", "unspecified"]).optional(),
    occasion: z.string().optional(),
    clothingSize: z.string().nullable().optional(),
    shoeSize: z.string().nullable().optional(),
    minBudget: z.number().nullable().optional(),
    maxBudget: z.number().nullable().optional(),
    preferredRetailers: z.array(z.string()).optional(),
    minResults: z.number().int().min(1).max(16).optional(),
  })
  .optional();

export async function POST(request: Request) {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;

  try {
    const body = z
      .object({
        query: z.string().trim().min(2).max(200),
        context: ContextSchema,
      })
      .parse(await request.json());

    if (typeof searchProductsOnWeb !== "function") {
      throw new Error("Product search is unavailable. Restart the dev server and try again.");
    }

    const searched = await searchProductsOnWeb(body.query, {
      ...JULIET_SHOPPING_PROFILE,
      ...body.context,
      minResults: body.context?.minResults ?? 10,
    });

    const results = (searched.results ?? [])
      .filter((hit) => isLikelyProductPageUrl(hit.sourceUrl) && Boolean(hit.imageUrl))
      .map((hit) => ({
        name: sanitizeText(hit.name, 200) || "Untitled product",
        brand: hit.brand ? sanitizeText(hit.brand, 80) : null,
        description: hit.description ? sanitizeText(hit.description, 1000) : "",
        category: hit.category,
        originalPrice: hit.originalPrice,
        imageUrl: sanitizeUrl(hit.imageUrl) || hit.imageUrl,
        sourceUrl: sanitizeUrl(hit.sourceUrl) || hit.sourceUrl,
        retailer: hit.retailer ? sanitizeText(hit.retailer, 80) : null,
        preferredSize:
          searched.clothingQuery && (hit.preferredSize || JULIET_SHOPPING_PROFILE.clothingSize)
            ? sanitizeText(
                hit.preferredSize || JULIET_SHOPPING_PROFILE.clothingSize,
                40,
              )
            : null,
        whyMatch: hit.whyMatch ? sanitizeText(hit.whyMatch, 240) : null,
      }));

    const warnings = [...(searched.warnings ?? [])];
    if (results.length === 0) {
      warnings.push(
        "No verified product pages with images. Try a more specific outfit or brand name.",
      );
    }

    return NextResponse.json({
      ok: true,
      results,
      warnings,
      profile: searched.profile,
    });
  } catch (error) {
    const status = error instanceof BudgetExceededError ? 402 : 400;
    const message =
      error instanceof z.ZodError
        ? "Enter at least 2 characters to search."
        : error instanceof Error
          ? error.message
          : "Product search failed";
    return NextResponse.json({ error: message }, { status });
  }
}
