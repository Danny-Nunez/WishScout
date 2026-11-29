import { NextResponse } from "next/server";
import { assertAdminAvailable } from "@/lib/security/admin-guard";
import { getBudgetSnapshot } from "@/lib/ai/budget";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const blocked = assertAdminAvailable();
  if (blocked) return blocked;

  try {
    const snapshot = await getBudgetSnapshot();
    return NextResponse.json(snapshot);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to load budget" },
      { status: 500 },
    );
  }
}
