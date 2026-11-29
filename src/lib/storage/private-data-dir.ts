import path from "node:path";

/** True on Vercel / Lambda where the project tree is read-only. */
export function isServerlessRuntime(): boolean {
  return Boolean(
    process.env.VERCEL ||
      process.env.AWS_LAMBDA_FUNCTION_NAME ||
      process.env.VERCEL_ENV,
  );
}

/**
 * Writable directory for ephemeral local state (AI usage, price-check markers).
 * On serverless hosts this must be under `/tmp`.
 */
export function getPrivateDataDir(): string {
  if (isServerlessRuntime()) {
    return path.join("/tmp", "wishscout-private");
  }
  return path.join(process.cwd(), "data", "private");
}

export function privateDataPath(...segments: string[]): string {
  return path.join(getPrivateDataDir(), ...segments);
}
