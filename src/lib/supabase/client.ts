import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let browserClient: SupabaseClient | null = null;
let serverClient: SupabaseClient | null = null;

export function getSupabaseEnv() {
  const url = process.env.SUPABASE_URL;
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  const jwksUrl = process.env.SUPABASE_JWKS_URL;
  return { url, publishableKey, secretKey, jwksUrl };
}

export function assertSupabaseConfigured(): {
  url: string;
  secretKey: string;
} {
  const { url, secretKey } = getSupabaseEnv();
  if (!url || !secretKey) {
    throw new Error(
      "Supabase is not configured. Set SUPABASE_URL and SUPABASE_SECRET_KEY in .env",
    );
  }
  return { url, secretKey };
}

/** Server-side client using the secret key (bypasses RLS). Never expose to the browser. */
export function getSupabaseAdmin(): SupabaseClient {
  if (serverClient) return serverClient;
  const { url, secretKey } = assertSupabaseConfigured();
  serverClient = createClient(url, secretKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
  return serverClient;
}

/** Optional browser client using the publishable key for future public reads. */
export function getSupabaseBrowser(): SupabaseClient {
  if (browserClient) return browserClient;
  const { url, publishableKey } = getSupabaseEnv();
  if (!url || !publishableKey) {
    throw new Error(
      "Supabase browser client requires SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY",
    );
  }
  browserClient = createClient(url, publishableKey);
  return browserClient;
}

export function resetSupabaseClientsForTests(): void {
  browserClient = null;
  serverClient = null;
}
