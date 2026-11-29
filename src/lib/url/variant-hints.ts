/**
 * Heuristics for color/size from product URLs and page text.
 * Helps when retailer HTML is blocked (captcha) or meta omits the selected variant.
 */

const COLOR_FROM_QUERY = /[?&](?:color|colour|dwvar_\w+_color|prefn1|prefv1)=([^&]+)/i;
const COLOR_WORDS =
  /\b(chestnut|beige|black|brown|navy|pink|purple|red|blue|green|grey|gray|white|cream|tan|chocolate|chestnut brown|natural|chestnut)\b/i;

export function isBlockedProductHtml(html: string): boolean {
  const sample = html.slice(0, 4000).toLowerCase();
  return (
    sample.includes("captcha-delivery") ||
    sample.includes("please enable js and disable any ad blocker") ||
    sample.includes("cf-challenge") ||
    sample.includes("attention required") ||
    sample.includes("access denied") ||
    (sample.includes("<title>ugg.com</title>") && sample.length < 2000)
  );
}

export function guessPreferredSize(text: string): string | null {
  const patterns = [
    /\bsize\s*[:#-]?\s*([0-9]{1,2}\s*\/\s*[0-9]{1,2})\b/i,
    /\bsize\s*[:#-]?\s*((?:xxs|xs|s|m|l|xl|xxl|xxxl)(?:\s*\/\s*(?:xxs|xs|s|m|l|xl|xxl|xxxl))?)\b/i,
    // Kids shoe/boot sizes: 1K, 13K, 2Y, 10C, 11T
    /\bsize\s*[:#-]?\s*([0-9]{1,2}\s*[KkCcTtYy])\b/i,
    /\b([0-9]{1,2}[Kk])\b/,
    /\bsize\s*[:#-]?\s*([0-9]{1,2}(?:Y|C|T)?)\b/i,
    /\b([0-9]{1,2}\s*\/\s*[0-9]{1,2})\s*(?:kids?|youth|girls?|boys?)?\b/i,
  ];
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match?.[1]) return match[1].replace(/\s+/g, "").toUpperCase().replace(/([0-9])K$/i, "$1K");
  }
  return null;
}

export function guessPreferredColor(text: string, pageUrl?: string): string | null {
  const hay = [pageUrl ?? "", text].join("\n");

  const query = hay.match(COLOR_FROM_QUERY);
  if (query?.[1]) {
    try {
      const decoded = decodeURIComponent(query[1].replace(/\+/g, " ")).trim();
      if (decoded) return titleCaseColor(decoded);
    } catch {
      // ignore
    }
  }

  // UGG and similar: ".../color-name/..." or "Color: Chestnut"
  const labeled =
    hay.match(/\bcolou?r\s*[:\-]\s*([A-Za-z][A-Za-z\s\-]{1,40})/i) ||
    hay.match(/\bselectedColou?r["']?\s*[:=]\s*["']([^"']+)["']/i) ||
    hay.match(/\bcolorName["']?\s*[:=]\s*["']([^"']+)["']/i);
  if (labeled?.[1]) {
    const cleaned = labeled[1].replace(/\s+/g, " ").trim();
    if (cleaned.length >= 3 && cleaned.length <= 40) return titleCaseColor(cleaned);
  }

  const word = hay.match(COLOR_WORDS);
  if (word?.[1]) return titleCaseColor(word[1]);

  return null;
}

function titleCaseColor(value: string): string {
  return value
    .trim()
    .split(/[\s_\-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

/** Pull style/SKU-like ids from paths such as /ultra-mini-bailey-bow/199727082861.html */
export function variantIdFromUrl(pageUrl: string): string | null {
  try {
    const path = new URL(pageUrl).pathname;
    const match = path.match(/\/(\d{8,})\.html?$/i) || path.match(/\/([A-Z0-9]{6,})\.html?$/i);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}
