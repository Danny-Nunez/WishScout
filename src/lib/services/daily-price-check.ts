import { readFile } from "node:fs/promises";
import { BudgetExceededError } from "@/lib/ai/budget";
import { getRepositories } from "@/lib/repositories";
import { refreshCompareOffers } from "@/lib/services/refresh-compare-offers";
import { publishAllPublicWishlists } from "@/lib/services/publish";
import { isLocalDev } from "@/lib/security/admin-guard";
import { atomicWriteFile } from "@/lib/storage/atomic-write";
import {
  isServerlessRuntime,
  privateDataPath,
} from "@/lib/storage/private-data-dir";

export const DEFAULT_PRICE_CHECK_HOUR = 8;
export const DEFAULT_PRICE_CHECK_TIMEZONE = "America/New_York";

function statePath(): string {
  return privateDataPath("daily-price-check.json");
}
const STALE_RUN_MS = 45 * 60 * 1000;

type DailyPriceCheckState = {
  dateKey: string;
  status: "running" | "completed";
  startedAt: string;
  finishedAt?: string;
  summary?: string;
};

export type DailyPriceCheckDecision = {
  run: boolean;
  dateKey: string;
  hour: number;
};

export function priceCheckConfig(): { hour: number; timeZone: string } {
  const parsed = Number(process.env.PRICE_CHECK_HOUR ?? DEFAULT_PRICE_CHECK_HOUR);
  const hour =
    Number.isInteger(parsed) && parsed >= 0 && parsed <= 23
      ? parsed
      : DEFAULT_PRICE_CHECK_HOUR;
  const timeZone = process.env.PRICE_CHECK_TIMEZONE?.trim() || DEFAULT_PRICE_CHECK_TIMEZONE;
  return { hour, timeZone };
}

export function zonedClock(date: Date, timeZone: string): { dateKey: string; hour: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const value = Object.fromEntries(parts.filter((part) => part.type !== "literal").map((part) => [part.type, part.value]));
  let hour = Number(value.hour);
  if (hour === 24) hour = 0;
  return {
    dateKey: `${value.year}-${value.month}-${value.day}`,
    hour,
  };
}

export function shouldRunDailyPriceCheck(params: {
  now: Date;
  state: DailyPriceCheckState | null;
  hour: number;
  timeZone: string;
}): DailyPriceCheckDecision {
  const clock = zonedClock(params.now, params.timeZone);
  // Morning window only: the scheduled hour through the next three hours.
  // A server that was off at 8:00 still catches up before noon, then waits until the next morning.
  const windowEnd = Math.min(params.hour + 4, 24);
  if (clock.hour < params.hour || clock.hour >= windowEnd) {
    return { run: false, dateKey: clock.dateKey, hour: clock.hour };
  }
  const state = params.state;
  if (state?.dateKey === clock.dateKey && state.status === "completed") {
    return { run: false, dateKey: clock.dateKey, hour: clock.hour };
  }
  if (state?.dateKey === clock.dateKey && state.status === "running") {
    const started = Date.parse(state.startedAt);
    if (Number.isFinite(started) && params.now.getTime() - started < STALE_RUN_MS) {
      return { run: false, dateKey: clock.dateKey, hour: clock.hour };
    }
  }
  return { run: true, dateKey: clock.dateKey, hour: clock.hour };
}

async function readState(): Promise<DailyPriceCheckState | null> {
  try {
    const raw = await readFile(statePath(), "utf8");
    const parsed = JSON.parse(raw) as DailyPriceCheckState;
    if (!parsed?.dateKey || (parsed.status !== "running" && parsed.status !== "completed")) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

async function writeState(state: DailyPriceCheckState): Promise<void> {
  try {
    await atomicWriteFile(statePath(), `${JSON.stringify(state, null, 2)}\n`);
  } catch (error) {
    console.warn(
      "[daily-price-check] could not persist state:",
      error instanceof Error ? error.message : error,
    );
  }
}

export async function readDailyPriceCheckState(): Promise<DailyPriceCheckState | null> {
  return readState();
}

export async function runDailyPriceCheck(dateKey: string): Promise<string> {
  const startedAt = new Date().toISOString();
  await writeState({ dateKey, status: "running", startedAt });

  const repos = getRepositories();
  const productIds = [
    ...new Set((await repos.wishlistItems.list()).map((item) => item.productId)),
  ];

  let ok = 0;
  let failed = 0;
  const notes: string[] = [];

  for (const productId of productIds) {
    const product = await repos.products.getById(productId);
    if (!product) {
      failed += 1;
      notes.push(`${productId}: missing product`);
      continue;
    }
    try {
      const result = await refreshCompareOffers(product);
      if (!result.ok) {
        failed += 1;
        notes.push(`${product.name}: ${result.error ?? "failed"}`);
        if (result.error?.toLowerCase().includes("budget")) break;
      } else {
        ok += 1;
        notes.push(
          `${product.name}: $${result.salePrice ?? "?"} at ${result.retailers.join(", ") || "no retailer"}`,
        );
      }
    } catch (error) {
      failed += 1;
      const message = error instanceof Error ? error.message : "failed";
      notes.push(`${product.name}: ${message}`);
      if (error instanceof BudgetExceededError || message.toLowerCase().includes("budget")) break;
    }
  }

  try {
    await publishAllPublicWishlists();
  } catch (error) {
    notes.push(
      `publish failed: ${error instanceof Error ? error.message : "unknown error"}`,
    );
  }

  const summary = `Checked ${ok} gift${ok === 1 ? "" : "s"}${failed ? `, ${failed} failed` : ""}.`;
  await writeState({
    dateKey,
    status: "completed",
    startedAt,
    finishedAt: new Date().toISOString(),
    summary: [summary, ...notes].join("\n"),
  });
  return summary;
}

const globalSchedule = globalThis as { __wishscoutDailyPriceCheck?: boolean };

export function startDailyPriceCheckScheduler(): void {
  if (globalSchedule.__wishscoutDailyPriceCheck) return;
  // Serverless (Vercel) has no durable process — skip interval scheduler.
  if (isServerlessRuntime()) return;
  if (!isLocalDev()) return;
  if (process.env.NEXT_PHASE === "phase-production-build") return;
  globalSchedule.__wishscoutDailyPriceCheck = true;

  let inFlight = false;

  const tick = async () => {
    if (inFlight) return;
    const { hour, timeZone } = priceCheckConfig();
    const decision = shouldRunDailyPriceCheck({
      now: new Date(),
      state: await readState(),
      hour,
      timeZone,
    });
    if (!decision.run) return;
    inFlight = true;
    console.info(
      `[daily-price-check] ${decision.dateKey} checking wishlist sale prices and retailers`,
    );
    try {
      const summary = await runDailyPriceCheck(decision.dateKey);
      console.info(`[daily-price-check] ${summary}`);
    } catch (error) {
      console.error("[daily-price-check] failed", error);
      await writeState({
        dateKey: decision.dateKey,
        status: "completed",
        startedAt: new Date().toISOString(),
        finishedAt: new Date().toISOString(),
        summary: error instanceof Error ? error.message : "Daily price check failed",
      }).catch(() => undefined);
    } finally {
      inFlight = false;
    }
  };

  const timer = setInterval(() => {
    void tick();
  }, 60_000);
  timer.unref?.();
  setTimeout(() => {
    void tick();
  }, 15_000).unref?.();
}
