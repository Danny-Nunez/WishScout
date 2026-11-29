import { NextResponse } from "next/server";
import { assertAdminAvailable } from "@/lib/security/admin-guard";
import { readWishlist, writeWishlist } from "@/lib/storage/wishlist-store";
import { ProfileSchema, DisplaySettingsSchema, WishlistConfigSchema } from "@/lib/schemas/wishlist";
import { z } from "zod";
import { sanitizeText, sanitizeUrl } from "@/lib/security/sanitize";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ProfileUpdateSchema = z.object({
  profile: ProfileSchema.partial().optional(),
  config: WishlistConfigSchema.partial().optional(),
  display: DisplaySettingsSchema.partial().optional(),
});

export async function PATCH(request: Request) {
  const blocked = assertAdminAvailable();
  if (blocked) return blocked;

  try {
    const body = ProfileUpdateSchema.parse(await request.json());
    const doc = await readWishlist();

    if (body.profile) {
      doc.profile = {
        ...doc.profile,
        ...body.profile,
        name: sanitizeText(body.profile.name ?? doc.profile.name, 80),
        welcomeMessage: sanitizeText(
          body.profile.welcomeMessage ?? doc.profile.welcomeMessage,
          500,
        ),
        profileImageUrl:
          body.profile.profileImageUrl === undefined
            ? doc.profile.profileImageUrl
            : sanitizeUrl(body.profile.profileImageUrl),
        ageNote:
          body.profile.ageNote === undefined
            ? doc.profile.ageNote
            : body.profile.ageNote
              ? sanitizeText(body.profile.ageNote, 80)
              : null,
      };
    }

    if (body.config) {
      doc.config = { ...doc.config, ...body.config };
    }

    if (body.display) {
      doc.display = { ...doc.display, ...body.display };
    }

    const saved = await writeWishlist(doc);
    return NextResponse.json({ ok: true, wishlist: saved });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update profile" },
      { status: 400 },
    );
  }
}
