import { mkdir, readFile, access } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { atomicWriteFile } from "@/lib/storage/atomic-write";
import { privateDataPath } from "@/lib/storage/private-data-dir";
import { calculateActualCost, estimateRequestCost } from "@/lib/ai/pricing";

function usagePath(): string {
  return privateDataPath("ai-usage.json");
}

const UsageRecordSchema = z.object({
  id: z.string(),
  operation: z.string(),
  model: z.string(),
  inputTokens: z.number().int().nonnegative(),
  outputTokens: z.number().int().nonnegative(),
  webSearchCalls: z.number().int().nonnegative(),
  estimatedCostUsd: z.number().nonnegative(),
  reservedCostUsd: z.number().nonnegative(),
  actualCostUsd: z.number().nonnegative().nullable(),
  status: z.enum(["reserved", "completed", "failed", "manual_review"]),
  createdAt: z.string().datetime(),
  completedAt: z.string().datetime().nullable(),
  notes: z.string().nullable().optional(),
});

const UsageDocumentSchema = z.object({
  monthKey: z.string(),
  monthlyBudgetUsd: z.number().positive(),
  reservedUsd: z.number().nonnegative(),
  spentUsd: z.number().nonnegative(),
  records: z.array(UsageRecordSchema),
});

export type UsageDocument = z.infer<typeof UsageDocumentSchema>;
export type UsageRecord = z.infer<typeof UsageRecordSchema>;

function currentMonthKey(date = new Date()): string {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
}

function defaultDoc(): UsageDocument {
  return {
    monthKey: currentMonthKey(),
    monthlyBudgetUsd: Number(process.env.AI_MONTHLY_BUDGET_USD ?? "1"),
    reservedUsd: 0,
    spentUsd: 0,
    records: [],
  };
}

async function exists(filePath: string): Promise<boolean> {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function readUsage(): Promise<UsageDocument> {
  const filePath = usagePath();
  try {
    await mkdir(path.dirname(filePath), { recursive: true });
  } catch {
    // Fall through — return in-memory defaults if FS is unavailable.
    return defaultDoc();
  }
  if (!(await exists(filePath))) {
    const doc = defaultDoc();
    try {
      await atomicWriteFile(filePath, `${JSON.stringify(doc, null, 2)}\n`);
    } catch {
      // ephemeral / read-only FS: keep defaults in memory for this request
    }
    return doc;
  }
  try {
    const raw = await readFile(filePath, "utf8");
    const parsed = UsageDocumentSchema.parse(JSON.parse(raw));
    const month = currentMonthKey();
    if (parsed.monthKey !== month) {
      const rolled: UsageDocument = {
        ...defaultDoc(),
        monthKey: month,
        monthlyBudgetUsd: parsed.monthlyBudgetUsd,
      };
      try {
        await atomicWriteFile(filePath, `${JSON.stringify(rolled, null, 2)}\n`);
      } catch {
        // ignore write failures
      }
      return rolled;
    }
    return parsed;
  } catch {
    return defaultDoc();
  }
}

async function writeUsage(doc: UsageDocument): Promise<UsageDocument> {
  const validated = UsageDocumentSchema.parse(doc);
  try {
    await atomicWriteFile(usagePath(), `${JSON.stringify(validated, null, 2)}\n`);
  } catch (error) {
    console.warn(
      "[budget] could not persist AI usage:",
      error instanceof Error ? error.message : error,
    );
  }
  return validated;
}

export type BudgetSnapshot = {
  monthKey: string;
  monthlyBudgetUsd: number;
  spentUsd: number;
  reservedUsd: number;
  remainingUsd: number;
  recordCount: number;
  unlimited: boolean;
};

/** Local testing default: no AI spend cap unless explicitly disabled. */
export function isAiBudgetUnlimited(): boolean {
  const flag = (process.env.AI_BUDGET_UNLIMITED ?? "true").trim().toLowerCase();
  return flag !== "false" && flag !== "0" && flag !== "no";
}

export async function getBudgetSnapshot(): Promise<BudgetSnapshot> {
  const doc = await readUsage();
  const unlimited = isAiBudgetUnlimited();
  const remaining = unlimited
    ? Number.POSITIVE_INFINITY
    : Math.max(
        0,
        Math.round((doc.monthlyBudgetUsd - doc.spentUsd - doc.reservedUsd) * 1_000_000) /
          1_000_000,
      );
  return {
    monthKey: doc.monthKey,
    monthlyBudgetUsd: doc.monthlyBudgetUsd,
    spentUsd: doc.spentUsd,
    reservedUsd: doc.reservedUsd,
    remainingUsd: remaining,
    recordCount: doc.records.length,
    unlimited,
  };
}

export class BudgetExceededError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BudgetExceededError";
  }
}

export async function reserveBudget(params: {
  operation: string;
  model: string;
  estimatedInputTokens: number;
  maxOutputTokens: number;
  maxWebSearches: number;
}): Promise<{ reservationId: string; reservedUsd: number; snapshot: BudgetSnapshot }> {
  const estimated = estimateRequestCost({
    estimatedInputTokens: params.estimatedInputTokens,
    maxOutputTokens: params.maxOutputTokens,
    maxWebSearches: params.maxWebSearches,
  });

  const doc = await readUsage();
  if (!isAiBudgetUnlimited()) {
    const available = doc.monthlyBudgetUsd - doc.spentUsd - doc.reservedUsd;
    if (estimated > available + 1e-9) {
      throw new BudgetExceededError(
        `AI budget exhausted. Need ~$${estimated.toFixed(4)} but only $${Math.max(0, available).toFixed(4)} remains this month.`,
      );
    }
  }

  const reservationId = `res_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  const record: UsageRecord = {
    id: reservationId,
    operation: params.operation,
    model: params.model,
    inputTokens: 0,
    outputTokens: 0,
    webSearchCalls: 0,
    estimatedCostUsd: estimated,
    reservedCostUsd: estimated,
    actualCostUsd: null,
    status: "reserved",
    createdAt: new Date().toISOString(),
    completedAt: null,
  };

  doc.reservedUsd = Math.round((doc.reservedUsd + estimated) * 1_000_000) / 1_000_000;
  doc.records.unshift(record);
  await writeUsage(doc);
  return {
    reservationId,
    reservedUsd: estimated,
    snapshot: await getBudgetSnapshot(),
  };
}

export async function reconcileBudget(params: {
  reservationId: string;
  inputTokens: number;
  outputTokens: number;
  webSearchCalls: number;
  status?: "completed" | "failed" | "manual_review";
  notes?: string;
}): Promise<BudgetSnapshot> {
  const doc = await readUsage();
  let record = doc.records.find((r) => r.id === params.reservationId);
  if (!record) {
    // Reservation may be missing after a parallel reset/reload; still log spend.
    record = {
      id: params.reservationId,
      operation: "unknown",
      model: "unknown",
      inputTokens: 0,
      outputTokens: 0,
      webSearchCalls: 0,
      estimatedCostUsd: 0,
      reservedCostUsd: 0,
      actualCostUsd: null,
      status: "reserved",
      createdAt: new Date().toISOString(),
      completedAt: null,
    };
    doc.records.unshift(record);
  }

  const actual = calculateActualCost({
    inputTokens: params.inputTokens,
    outputTokens: params.outputTokens,
    webSearchCalls: params.webSearchCalls,
  });

  doc.reservedUsd = Math.max(
    0,
    Math.round((doc.reservedUsd - record.reservedCostUsd) * 1_000_000) / 1_000_000,
  );

  if (params.status === "failed") {
    record.status = "failed";
    record.actualCostUsd = actual;
    record.inputTokens = params.inputTokens;
    record.outputTokens = params.outputTokens;
    record.webSearchCalls = params.webSearchCalls;
    record.completedAt = new Date().toISOString();
    record.notes = params.notes ?? record.notes;
    // Still count spent if tokens were used
    if (actual > 0) {
      doc.spentUsd = Math.round((doc.spentUsd + actual) * 1_000_000) / 1_000_000;
    }
  } else if (params.status === "manual_review") {
    record.status = "manual_review";
    record.actualCostUsd = null;
    record.notes = params.notes ?? "Usage could not be calculated reliably";
    record.completedAt = new Date().toISOString();
    // Fail closed: keep the reserved amount as spent
    doc.spentUsd = Math.round((doc.spentUsd + record.reservedCostUsd) * 1_000_000) / 1_000_000;
  } else {
    record.status = "completed";
    record.actualCostUsd = actual;
    record.inputTokens = params.inputTokens;
    record.outputTokens = params.outputTokens;
    record.webSearchCalls = params.webSearchCalls;
    record.completedAt = new Date().toISOString();
    doc.spentUsd = Math.round((doc.spentUsd + actual) * 1_000_000) / 1_000_000;
  }

  await writeUsage(doc);
  return getBudgetSnapshot();
}

export async function releaseReservation(reservationId: string, notes?: string): Promise<void> {
  const doc = await readUsage();
  const record = doc.records.find((r) => r.id === reservationId);
  if (!record || record.status !== "reserved") return;
  doc.reservedUsd = Math.max(
    0,
    Math.round((doc.reservedUsd - record.reservedCostUsd) * 1_000_000) / 1_000_000,
  );
  record.status = "failed";
  record.completedAt = new Date().toISOString();
  record.notes = notes ?? "Released without usage";
  record.actualCostUsd = 0;
  await writeUsage(doc);
}
