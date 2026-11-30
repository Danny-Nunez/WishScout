const KNOWN_RETAILERS: Array<{ match: RegExp; name: string; domain: string }> = [
  { match: /(?:^|\.)abercrombie\.com$/i, name: "Abercrombie Kids", domain: "abercrombie.com" },
  { match: /(?:^|\.)amazon\.[a-z.]+$/i, name: "Amazon", domain: "amazon.com" },
  { match: /(?:^|\.)target\.com$/i, name: "Target", domain: "target.com" },
  { match: /(?:^|\.)walmart\.com$/i, name: "Walmart", domain: "walmart.com" },
  { match: /(?:^|\.)bestbuy\.com$/i, name: "Best Buy", domain: "bestbuy.com" },
  { match: /(?:^|\.)ebay\.[a-z.]+$/i, name: "eBay", domain: "ebay.com" },
  { match: /(?:^|\.)etsy\.com$/i, name: "Etsy", domain: "etsy.com" },
  { match: /(?:^|\.)nike\.com$/i, name: "Nike", domain: "nike.com" },
  { match: /(?:^|\.)adidas\.com$/i, name: "Adidas", domain: "adidas.com" },
  { match: /(?:^|\.)gap\.com$/i, name: "Gap", domain: "gap.com" },
  { match: /(?:^|\.)oldnavy\.com$/i, name: "Old Navy", domain: "oldnavy.com" },
  { match: /(?:^|\.)hm\.com$/i, name: "H&M", domain: "hm.com" },
  { match: /(?:^|\.)zara\.com$/i, name: "Zara", domain: "zara.com" },
  { match: /(?:^|\.)lego\.com$/i, name: "LEGO", domain: "lego.com" },
  { match: /(?:^|\.)mattel\.com$/i, name: "Mattel", domain: "mattel.com" },
  { match: /(?:^|\.)toysrus\.com$/i, name: "Toys\"R\"Us", domain: "toysrus.com" },
  { match: /(?:^|\.)kohls\.com$/i, name: "Kohl's", domain: "kohls.com" },
  { match: /(?:^|\.)macys\.com$/i, name: "Macy's", domain: "macys.com" },
  { match: /(?:^|\.)nordstrom\.com$/i, name: "Nordstrom", domain: "nordstrom.com" },
  { match: /(?:^|\.)costco\.com$/i, name: "Costco", domain: "costco.com" },
  { match: /(?:^|\.)samsclub\.com$/i, name: "Sam's Club", domain: "samsclub.com" },
  {
    match: /(?:^|\.)dickssportinggoods\.com$/i,
    name: "Dick's Sporting Goods",
    domain: "dickssportinggoods.com",
  },
  { match: /(?:^|\.)footlocker\.com$/i, name: "Foot Locker", domain: "footlocker.com" },
  { match: /(?:^|\.)ugg\.com$/i, name: "UGG", domain: "ugg.com" },
];

const NAME_TO_DOMAIN: Record<string, string> = Object.fromEntries(
  KNOWN_RETAILERS.map((entry) => [entry.name.toLowerCase(), entry.domain]),
);

function titleCaseHost(host: string): string {
  const base = host.replace(/^www\./i, "").split(".")[0] ?? host;
  return base
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function unwrapAffiliateDestination(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "sovrn.co" || host.endsWith(".sovrn.co") || host === "redirect.viglink.com") {
      const dest =
        parsed.searchParams.get("u") ||
        parsed.searchParams.get("out") ||
        parsed.searchParams.get("url");
      if (dest) {
        const decoded = decodeURIComponent(dest);
        if (decoded.startsWith("http")) return decoded;
      }
    }
  } catch {
    /* keep raw */
  }
  return rawUrl;
}

function hostFromUrl(rawUrl: string | null | undefined): string | null {
  if (!rawUrl) return null;
  try {
    const destination = unwrapAffiliateDestination(rawUrl);
    return new URL(destination).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return null;
  }
}

/**
 * Derive a human retailer label from a product/offer URL.
 * Prefer known brand domains; fall back to a cleaned hostname.
 */
export function retailerFromUrl(
  rawUrl: string | null | undefined,
  fallback = "Online retailer",
): string {
  const host = hostFromUrl(rawUrl);
  if (!host) return fallback;
  for (const entry of KNOWN_RETAILERS) {
    if (entry.match.test(host)) return entry.name;
  }
  return titleCaseHost(host) || fallback;
}

/** Resolve a registrable domain for logo lookup. */
export function retailerDomain(params: {
  url?: string | null;
  retailer?: string | null;
}): string | null {
  const host = hostFromUrl(params.url);
  if (host) {
    for (const entry of KNOWN_RETAILERS) {
      if (entry.match.test(host)) return entry.domain;
    }
    return host;
  }
  const name = params.retailer?.trim().toLowerCase();
  if (!name) return null;
  return NAME_TO_DOMAIN[name] ?? null;
}

/** Favicon/logo URL for a retailer (safe for public <img>). */
export function retailerLogoUrl(params: {
  url?: string | null;
  retailer?: string | null;
}): string | null {
  const domain = retailerDomain(params);
  if (!domain) return null;
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`;
}
