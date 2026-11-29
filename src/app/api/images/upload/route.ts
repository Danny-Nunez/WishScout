import { NextResponse } from "next/server";
import { assertAdminAvailable } from "@/lib/security/admin-guard";
import {
  saveUploadedProductImage,
  saveUploadedProfileImage,
} from "@/lib/ai/images";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function POST(request: Request) {
  const blocked = assertAdminAvailable();
  if (blocked) return blocked;

  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "file is required" }, { status: 400 });
    }
    if (!ALLOWED.has(file.type)) {
      return NextResponse.json({ error: "Only JPEG, PNG, or WebP images are allowed" }, { status: 400 });
    }
    if (file.size > 3_000_000) {
      return NextResponse.json({ error: "Image must be under 3 MB" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const kind = String(form.get("kind") ?? "product").toLowerCase();
    const imageUrl =
      kind === "profile"
        ? await saveUploadedProfileImage({
            buffer,
            mimeType: file.type,
            profileKey: String(form.get("profileKey") ?? form.get("productId") ?? "profile"),
          })
        : await saveUploadedProductImage({
            buffer,
            mimeType: file.type,
            productId: String(form.get("productId") ?? "upload"),
          });

    return NextResponse.json({ ok: true, imageUrl });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed" },
      { status: 400 },
    );
  }
}
