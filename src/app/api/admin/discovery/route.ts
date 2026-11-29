import { NextResponse } from "next/server";
import { z } from "zod";
import { isSessionResponse, requireAdminSession } from "@/lib/auth/request";
import { BudgetExceededError } from "@/lib/ai/client";
import {
  DiscoveryQuerySchema,
} from "@/lib/schemas/collections";
import {
  generateGiftRecommendations,
  loadMoreGiftRecommendations,
} from "@/lib/ai/discovery";
import {
  addRecommendationToWishlist,
  setRecommendationStatus,
} from "@/lib/services/discovery-actions";
import { getRepositories } from "@/lib/repositories";
import {
  DISCOVERY_INITIAL_SIZE,
  DISCOVERY_PAGE_SIZE,
} from "@/lib/schemas/collections";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;
  const runs = (await getRepositories().recommendations.list()).sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
  return NextResponse.json({ runs: runs.slice(0, 10) });
}

export async function POST(request: Request) {
  const session = await requireAdminSession();
  if (isSessionResponse(session)) return session;

  try {
    const body = (await request.json()) as {
      action?: string;
      query?: unknown;
      forceRefresh?: boolean;
      runId?: string;
      recommendationId?: string;
      status?: "approved" | "rejected" | "pending";
    };

    if (body.action === "generate") {
      const query = DiscoveryQuerySchema.parse({
        ...(body.query as object),
        count: DISCOVERY_INITIAL_SIZE,
      });
      const run = await generateGiftRecommendations(query, {
        forceRefresh: body.forceRefresh,
      });
      return NextResponse.json({ ok: true, run });
    }

    if (body.action === "loadMore") {
      const runId = z.string().uuid().parse(body.runId);
      const result = await loadMoreGiftRecommendations({
        runId,
        pageSize: DISCOVERY_PAGE_SIZE,
      });
      return NextResponse.json({
        ok: true,
        run: result.run,
        added: result.added,
        exhausted: result.added === 0,
      });
    }

    if (body.action === "add") {
      const parsed = z
        .object({
          runId: z.string().uuid(),
          recommendationId: z.string().uuid(),
          wishlistId: z.string().uuid().optional(),
        })
        .parse(body);
      const result = await addRecommendationToWishlist(parsed);
      return NextResponse.json({ ok: true, ...result });
    }

    if (body.action === "status") {
      const parsed = z
        .object({
          runId: z.string().uuid(),
          recommendationId: z.string().uuid(),
          status: z.enum(["approved", "rejected", "pending"]),
        })
        .parse(body);
      const item = await setRecommendationStatus(parsed);
      return NextResponse.json({ ok: true, item });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (error) {
    const status = error instanceof BudgetExceededError ? 402 : 400;
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Discovery failed" },
      { status },
    );
  }
}
