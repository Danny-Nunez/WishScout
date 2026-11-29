import { describe, expect, it, beforeEach, afterEach } from "vitest";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  BudgetExceededError,
  getBudgetSnapshot,
  reconcileBudget,
  releaseReservation,
  reserveBudget,
} from "@/lib/ai/budget";

const usagePath = path.join(process.cwd(), "data", "private", "ai-usage.json");

async function resetUsage(budget = 1) {
  await mkdir(path.dirname(usagePath), { recursive: true });
  const monthKey = `${new Date().getUTCFullYear()}-${String(new Date().getUTCMonth() + 1).padStart(2, "0")}`;
  await writeFile(
    usagePath,
    JSON.stringify(
      {
        monthKey,
        monthlyBudgetUsd: budget,
        reservedUsd: 0,
        spentUsd: 0,
        records: [],
      },
      null,
      2,
    ),
  );
}

describe("AI budget controls", () => {
  const previousUnlimited = process.env.AI_BUDGET_UNLIMITED;

  beforeEach(async () => {
    process.env.AI_BUDGET_UNLIMITED = "false";
    await resetUsage(1);
  });

  afterEach(async () => {
    await resetUsage(1);
    if (previousUnlimited === undefined) delete process.env.AI_BUDGET_UNLIMITED;
    else process.env.AI_BUDGET_UNLIMITED = previousUnlimited;
  });

  it("reserves and reconciles budget", async () => {
    const reservation = await reserveBudget({
      operation: "test",
      model: "gpt-4.1-mini",
      estimatedInputTokens: 500,
      maxOutputTokens: 200,
      maxWebSearches: 1,
    });
    expect(reservation.reservedUsd).toBeGreaterThan(0);

    const afterReserve = await getBudgetSnapshot();
    expect(afterReserve.reservedUsd).toBeGreaterThan(0);

    await reconcileBudget({
      reservationId: reservation.reservationId,
      inputTokens: 400,
      outputTokens: 100,
      webSearchCalls: 1,
      status: "completed",
    });

    const after = await getBudgetSnapshot();
    expect(after.reservedUsd).toBe(0);
    expect(after.spentUsd).toBeGreaterThan(0);
  });

  it("fails closed when budget is exhausted", async () => {
    await resetUsage(0.001);
    await expect(
      reserveBudget({
        operation: "test-exhaust",
        model: "gpt-4.1-mini",
        estimatedInputTokens: 50000,
        maxOutputTokens: 5000,
        maxWebSearches: 5,
      }),
    ).rejects.toBeInstanceOf(BudgetExceededError);
  });

  it("skips spend caps when unlimited", async () => {
    process.env.AI_BUDGET_UNLIMITED = "true";
    await resetUsage(0.001);
    const reservation = await reserveBudget({
      operation: "test-unlimited",
      model: "gpt-4.1-mini",
      estimatedInputTokens: 50000,
      maxOutputTokens: 5000,
      maxWebSearches: 5,
    });
    expect(reservation.reservationId).toBeTruthy();
    const snap = await getBudgetSnapshot();
    expect(snap.unlimited).toBe(true);
  });

  it("releases unused reservations", async () => {
    const reservation = await reserveBudget({
      operation: "release-test",
      model: "gpt-4.1-mini",
      estimatedInputTokens: 100,
      maxOutputTokens: 100,
      maxWebSearches: 0,
    });
    await releaseReservation(reservation.reservationId, "cancelled");
    const snap = await getBudgetSnapshot();
    expect(snap.reservedUsd).toBe(0);
  });
});
