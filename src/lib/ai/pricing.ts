/**
 * Configurable provider pricing used for local budget estimates.
 * Override via environment variables (USD per 1M tokens / per search call).
 */
export type ModelPricing = {
  inputPerMillion: number;
  outputPerMillion: number;
  webSearchPerCall: number;
};

export function getModelPricing(): ModelPricing {
  return {
    inputPerMillion: Number(process.env.OPENAI_PRICE_INPUT_PER_MILLION ?? "0.15"),
    outputPerMillion: Number(process.env.OPENAI_PRICE_OUTPUT_PER_MILLION ?? "0.60"),
    webSearchPerCall: Number(process.env.OPENAI_PRICE_WEB_SEARCH_PER_CALL ?? "0.025"),
  };
}

export function estimateRequestCost(params: {
  estimatedInputTokens: number;
  maxOutputTokens: number;
  maxWebSearches: number;
}): number {
  const pricing = getModelPricing();
  const input = (params.estimatedInputTokens / 1_000_000) * pricing.inputPerMillion;
  const output = (params.maxOutputTokens / 1_000_000) * pricing.outputPerMillion;
  const search = params.maxWebSearches * pricing.webSearchPerCall;
  return Math.round((input + output + search) * 1_000_000) / 1_000_000;
}

export function calculateActualCost(params: {
  inputTokens: number;
  outputTokens: number;
  webSearchCalls: number;
}): number {
  const pricing = getModelPricing();
  const input = (params.inputTokens / 1_000_000) * pricing.inputPerMillion;
  const output = (params.outputTokens / 1_000_000) * pricing.outputPerMillion;
  const search = params.webSearchCalls * pricing.webSearchPerCall;
  return Math.round((input + output + search) * 1_000_000) / 1_000_000;
}
