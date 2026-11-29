import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import type { z } from "zod";
import { BudgetExceededError, reconcileBudget, releaseReservation, reserveBudget } from "@/lib/ai/budget";

export function getOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured. Add it to .env.local for admin AI features.");
  }
  return new OpenAI({ apiKey });
}

export function getModel(): string {
  return process.env.OPENAI_MODEL ?? "gpt-4.1-mini";
}

/** Higher model for shopping/product web search (supports web_search filters). */
export function getSearchModel(): string {
  return process.env.OPENAI_SEARCH_MODEL ?? "gpt-4o";
}

function modelSupportsWebSearchFilters(model: string): boolean {
  // gpt-4.1-mini rejects filters; prefer gpt-4o / gpt-5+ for shopping domain filters.
  if (/mini|nano/i.test(model)) return false;
  if (/^gpt-4\.1($|-)/i.test(model)) return false;
  return true;
}

export type AiCallResult<T> = {
  data: T;
  usage: {
    inputTokens: number;
    outputTokens: number;
    webSearchCalls: number;
  };
  reservationId: string;
};

function countWebSearchCalls(response: OpenAI.Responses.Response): number {
  const usage = response.usage as
    | {
        tool_usage?: { web_search?: { num_requests?: number } };
      }
    | undefined;
  const fromUsage = usage?.tool_usage?.web_search?.num_requests;
  if (typeof fromUsage === "number") return fromUsage;

  return response.output.filter((item) => item.type === "web_search_call").length;
}

function extractJsonObject(text: string): string | null {
  const trimmed = text.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("{") && trimmed.endsWith("}")) return trimmed;

  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start >= 0 && end > start) return trimmed.slice(start, end + 1);
  return null;
}

function parseStructuredOutput<T extends z.ZodType>(
  schema: T,
  response: OpenAI.Responses.Response,
): z.infer<T> {
  if (response.status === "incomplete") {
    const reason = response.incomplete_details?.reason ?? "unknown";
    throw new Error(
      reason === "max_output_tokens"
        ? "AI response was truncated before finishing JSON. Try again."
        : `AI response incomplete (${reason}). Try again.`,
    );
  }

  const raw = response.output_text ?? "";
  const jsonText = extractJsonObject(raw);
  if (!jsonText) {
    throw new Error("AI returned no structured product data. Please try again or enter details manually.");
  }

  let value: unknown;
  try {
    value = JSON.parse(jsonText);
  } catch {
    throw new Error("AI returned invalid structured JSON (often truncated). Please try again.");
  }

  return schema.parse(value);
}

function inputToText(input: OpenAI.Responses.ResponseCreateParams["input"]): string {
  if (typeof input === "string") return input;
  if (!Array.isArray(input)) return JSON.stringify(input);

  const parts: string[] = [];
  for (const item of input) {
    if (!item || typeof item !== "object") continue;
    if ("content" in item) {
      const content = (item as { content?: unknown }).content;
      if (typeof content === "string") {
        parts.push(content);
        continue;
      }
      if (Array.isArray(content)) {
        for (const block of content) {
          if (
            block &&
            typeof block === "object" &&
            "text" in block &&
            typeof (block as { text?: unknown }).text === "string"
          ) {
            parts.push((block as { text: string }).text);
          }
        }
      }
    }
  }
  return parts.join("\n");
}

/**
 * Structured OpenAI Responses call.
 * When web search is enabled we do two steps:
 * 1) research with web_search (free-form notes)
 * 2) format those notes into strict JSON (no tools)
 * That avoids empty/invalid structured output when tools + json_schema fight.
 */
export async function runStructuredAi<T extends z.ZodType>(params: {
  operation: string;
  schema: T;
  schemaName: string;
  input: OpenAI.Responses.ResponseCreateParams["input"];
  instructions?: string;
  /** Override default OPENAI_MODEL for this call. */
  model?: string;
  useWebSearch?: boolean;
  /** Optional allowlist (rare). Prefer blockedDomains + shopping intent for product search. */
  webSearchAllowedDomains?: string[];
  /** Optional blocklist (e.g. social/video sites) when the model supports filters. */
  webSearchBlockedDomains?: string[];
  /** Prefer shoppable product pages with prices over articles/videos. */
  shoppingSearch?: boolean;
  maxOutputTokens?: number;
  maxWebSearches?: number;
  estimatedInputTokens?: number;
}): Promise<AiCallResult<z.infer<T>>> {
  const model = params.model?.trim() || getModel();
  const maxOutputTokens = params.maxOutputTokens ?? 1200;
  const maxWebSearches = params.useWebSearch ? (params.maxWebSearches ?? 3) : 0;

  const { reservationId } = await reserveBudget({
    operation: params.operation,
    model,
    estimatedInputTokens: params.estimatedInputTokens ?? 2000,
    maxOutputTokens: params.useWebSearch ? maxOutputTokens + 1500 : maxOutputTokens,
    maxWebSearches,
  });

  try {
    const client = getOpenAIClient();
    const defaultInstructions =
      params.instructions ??
      "You extract verified product information. Never invent prices, retailer names, availability, or URLs. Use null when unverified.";

    let totalInputTokens = 0;
    let totalOutputTokens = 0;
    let totalWebSearchCalls = 0;

    async function createWithRetry(
      body: OpenAI.Responses.ResponseCreateParamsNonStreaming,
      attempts = 2,
    ) {
      let lastError: unknown;
      for (let i = 0; i < attempts; i += 1) {
        try {
          return await client.responses.create(body);
        } catch (error) {
          lastError = error;
          const status =
            error && typeof error === "object" && "status" in error
              ? Number((error as { status?: number }).status)
              : 0;
          if (status < 500 || i === attempts - 1) throw error;
          await new Promise((resolve) => setTimeout(resolve, 800 * (i + 1)));
        }
      }
      throw lastError;
    }

    let researchNotes = "";
    if (params.useWebSearch) {
      const preferredDomains = params.webSearchAllowedDomains ?? [];
      const blockedDomains = params.webSearchBlockedDomains ?? [];
      const shoppingGuidance = params.shoppingSearch
        ? `
Search like Google Shopping across ANY US retailer or brand store (not a fixed vendor list):
- Prefer buyable product listing pages with a current USD price (Add to cart / Buy now).
- Query with shopping intent (buy, shop, price, product page).
- Exclude YouTube, TikTok, Pinterest, Instagram, Reddit, blogs, news, promo videos, and gift guides unless they link a real product page.
- Every candidate MUST include a real productUrl on a shoppable store and a verified price when shown.
- Any legitimate retailer/brand shop is allowed — do not limit results to Amazon/Target/Walmart only.`
        : "";

      const supportsWebSearchFilters = modelSupportsWebSearchFilters(model);
      let webSearchTool: OpenAI.Responses.Tool = { type: "web_search" };
      if (supportsWebSearchFilters && preferredDomains.length > 0) {
        webSearchTool = {
          type: "web_search",
          filters: { allowed_domains: preferredDomains },
        };
      } else if (supportsWebSearchFilters && blockedDomains.length > 0) {
        webSearchTool = {
          type: "web_search",
          // blocked_domains is supported by the API; SDK typings may lag.
          filters: {
            // @ts-expect-error blocked_domains exists on web_search filters
            blocked_domains: blockedDomains,
          },
        };
      }

      const research = await createWithRetry({
        model,
        input: params.input,
        instructions: `${defaultInstructions}
${shoppingGuidance}

Use web search. Return concise research notes for each product candidate with:
name, brand, model, description, category, age range, interests, price USD, retailer,
productUrl, imageUrl, sourceUrls, recommendationReason, popularity evidence, suggestionKind.
Copy productUrl and imageUrl exactly from search results. Use null when unverified.
Every product should include a real product image URL from search when one is available.
Do not invent Amazon CDN image paths.`,
        tools: [webSearchTool],
        tool_choice: params.shoppingSearch ? "required" : "auto",
        // Research notes can be verbose; keep a solid floor without starving the JSON pass.
        max_output_tokens: Math.max(2500, Math.floor(maxOutputTokens * 0.45)),
      });

      totalInputTokens += research.usage?.input_tokens ?? 0;
      totalOutputTokens += research.usage?.output_tokens ?? 0;
      totalWebSearchCalls += countWebSearchCalls(research);
      researchNotes = (research.output_text ?? "").trim();

      if (!researchNotes) {
        throw new Error("AI web search returned no product notes. Please try again.");
      }
      // Keep format step under control — huge research dumps cause JSON truncation.
      if (researchNotes.length > 14_000) {
        researchNotes = `${researchNotes.slice(0, 14_000)}\n…[truncated]`;
      }
    }

    const formatInput: OpenAI.Responses.ResponseCreateParams["input"] = params.useWebSearch
      ? [
          {
            role: "user",
            content: [
              {
                type: "input_text",
                text: `Convert these web-search gift research notes into the required JSON schema.
Keep only real products. Preserve exact productUrl/imageUrl values from the notes, or use null.
Never invent URLs. Keep string fields short so the full JSON fits.

Original request:
${inputToText(params.input)}

Research notes:
${researchNotes}`,
              },
            ],
          },
        ]
      : params.input;

    const structured = await createWithRetry({
      model,
      input: formatInput,
      instructions: `${defaultInstructions}
Return only valid JSON matching the schema. No markdown. Prefer shorter string values.`,
      max_output_tokens: maxOutputTokens,
      text: {
        format: zodTextFormat(params.schema, params.schemaName),
      },
    });

    totalInputTokens += structured.usage?.input_tokens ?? 0;
    totalOutputTokens += structured.usage?.output_tokens ?? 0;

    const data = parseStructuredOutput(params.schema, structured);

    await reconcileBudget({
      reservationId,
      inputTokens: totalInputTokens,
      outputTokens: totalOutputTokens,
      webSearchCalls: totalWebSearchCalls,
      status: "completed",
    });

    return {
      data,
      usage: {
        inputTokens: totalInputTokens,
        outputTokens: totalOutputTokens,
        webSearchCalls: totalWebSearchCalls,
      },
      reservationId,
    };
  } catch (error) {
    if (error instanceof BudgetExceededError) throw error;
    try {
      await releaseReservation(
        reservationId,
        error instanceof Error ? error.message : "AI request failed",
      );
    } catch {
      // ignore release errors
    }
    throw error;
  }
}

export { BudgetExceededError };
