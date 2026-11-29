import { NextResponse } from "next/server";
import { z } from "zod";
import { toFirstName } from "@/lib/security/sanitize";
import { reserveGift } from "@/lib/services/wishlist";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BodySchema = z.object({
  productId: z.string().uuid(),
  name: z.string().min(1).max(40),
  slug: z.string().min(1).max(80),
  /** Release is admin-only; public endpoint only accepts reserve. */
  action: z.literal("reserve").default("reserve"),
});

export async function POST(request: Request) {
  try {
    const parsed = BodySchema.parse(await request.json());
    const name = toFirstName(parsed.name);
    if (!name) {
      return NextResponse.json({ error: "Please enter your first name." }, { status: 400 });
    }

    const result = await reserveGift({
      productId: parsed.productId,
      name,
      slug: parsed.slug,
    });

    return NextResponse.json({ ok: true, reservation: result });
  } catch (error) {
    const message =
      error instanceof z.ZodError
        ? "Invalid reservation request."
        : error instanceof Error
          ? error.message
          : "Could not update reservation";
    const status = message.startsWith("Already reserved") ? 409 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
