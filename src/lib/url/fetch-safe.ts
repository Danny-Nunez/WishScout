import { assertSafeFetchUrl } from "@/lib/url/ssrf";

const MAX_RESPONSE_BYTES = 2_000_000; // 2 MB
const MAX_REDIRECTS = 3;
const FETCH_TIMEOUT_MS = 12_000;
const BROWSER_UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

export type SafeFetchResult = {
  finalUrl: string;
  contentType: string | null;
  body: string;
};

export async function safeFetchText(rawUrl: string): Promise<SafeFetchResult> {
  let current = await assertSafeFetchUrl(rawUrl);

  for (let redirect = 0; redirect <= MAX_REDIRECTS; redirect += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    try {
      const response = await fetch(current.toString(), {
        method: "GET",
        redirect: "manual",
        signal: controller.signal,
        headers: {
          "User-Agent": BROWSER_UA,
          Accept: "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
          "Accept-Language": "en-US,en;q=0.9",
        },
      });

      if ([301, 302, 303, 307, 308].includes(response.status)) {
        const location = response.headers.get("location");
        if (!location) throw new Error("Redirect missing Location header");
        current = await assertSafeFetchUrl(new URL(location, current).toString());
        continue;
      }

      if (!response.ok) {
        throw new Error(`Fetch failed with status ${response.status}`);
      }

      const contentLength = response.headers.get("content-length");
      if (contentLength && Number(contentLength) > MAX_RESPONSE_BYTES) {
        throw new Error("Response too large");
      }

      const buffer = Buffer.from(await response.arrayBuffer());
      if (buffer.byteLength > MAX_RESPONSE_BYTES) {
        throw new Error("Response too large");
      }

      return {
        finalUrl: current.toString(),
        contentType: response.headers.get("content-type"),
        body: buffer.toString("utf8"),
      };
    } finally {
      clearTimeout(timer);
    }
  }

  throw new Error("Too many redirects");
}

export async function safeFetchBinary(
  rawUrl: string,
  maxBytes = MAX_RESPONSE_BYTES,
): Promise<{ buffer: Buffer; contentType: string | null; finalUrl: string }> {
  const url = await assertSafeFetchUrl(rawUrl);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const response = await fetch(url.toString(), {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": BROWSER_UA,
        Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
      },
    });
    if (!response.ok) throw new Error(`Image fetch failed (${response.status})`);
    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.byteLength > maxBytes) throw new Error("Image too large");
    return {
      buffer,
      contentType: response.headers.get("content-type"),
      finalUrl: response.url || url.toString(),
    };
  } finally {
    clearTimeout(timer);
  }
}
