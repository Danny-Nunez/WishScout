import { safeFetchText } from "@/lib/url/fetch-safe";

/** Public Target web API key shipped in their frontend JS. */
const TARGET_API_KEY = "9f36aeafbe60771e321a7cc95a78140772ab3e96";

export type TargetLivePrice = {
  salePrice: number | null;
  listPrice: number | null;
  title: string | null;
  tcin: string;
};

export function targetTcinFromUrl(rawUrl: string): string | null {
  try {
    const path = new URL(rawUrl).pathname;
    const match = path.match(/\/A-(\d{7,12})(?:\/|$)/i) || path.match(/\/-\/A-(\d{7,12})/i);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

function parseMoney(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value) && value > 0) {
    return Math.round(value * 100) / 100;
  }
  if (typeof value === "string") {
    const cleaned = value.replace(/[^0-9.]/g, "");
    const num = Number(cleaned);
    if (Number.isFinite(num) && num > 0) return Math.round(num * 100) / 100;
  }
  return null;
}

function pricesFromTargetNode(node: Record<string, unknown>): {
  salePrice: number | null;
  listPrice: number | null;
} {
  const salePrice =
    parseMoney(node.current_retail) ??
    parseMoney(node.formatted_current_price) ??
    parseMoney(node.current_price);
  let listPrice =
    parseMoney(node.reg_retail) ??
    parseMoney(node.formatted_comparison_price) ??
    parseMoney(node.regular_retail) ??
    parseMoney(node.list_price);

  const saleType = String(node.formatted_current_price_type ?? "").toLowerCase();
  // When Target marks current as "reg", there is no separate sale.
  if (saleType === "reg" && listPrice == null) {
    listPrice = null;
  }
  if (listPrice != null && salePrice != null && listPrice <= salePrice) {
    listPrice = null;
  }
  return { salePrice, listPrice };
}

/**
 * Target product pages are SPA shells — prices live in RedSky, not HTML.
 * Fetch current (sale) + regular (was) price for a Target /p/.../A-{tcin} URL.
 */
export async function fetchTargetLivePrice(rawUrl: string): Promise<TargetLivePrice | null> {
  const tcin = targetTcinFromUrl(rawUrl);
  if (!tcin) return null;

  const apiUrl =
    `https://redsky.target.com/redsky_aggregations/v1/web/pdp_client_v1` +
    `?key=${TARGET_API_KEY}` +
    `&tcin=${encodeURIComponent(tcin)}` +
    `&pricing_store_id=3991` +
    `&has_financing_options=true` +
    `&visitor_id=01A227AE1973020097F23106A7455031` +
    `&channel=WEB` +
    `&channel_device=WEB` +
    `&page=${encodeURIComponent(`/p/A-${tcin}`)}`;

  const fetched = await safeFetchText(apiUrl);
  const json = JSON.parse(fetched.body) as {
    data?: { product?: Record<string, unknown> };
  };
  const product = json.data?.product;
  if (!product) return null;

  const priceNode =
    product.price && typeof product.price === "object"
      ? (product.price as Record<string, unknown>)
      : null;
  if (!priceNode) return null;

  const { salePrice, listPrice } = pricesFromTargetNode(priceNode);
  if (salePrice == null && listPrice == null) return null;

  const description =
    product.item && typeof product.item === "object"
      ? ((product.item as Record<string, unknown>).product_description as
          | Record<string, unknown>
          | undefined)
      : undefined;
  const title =
    (typeof description?.title === "string" && description.title) ||
    (typeof product.title === "string" && product.title) ||
    null;

  return { salePrice, listPrice, title, tcin };
}

/** Pull Target prices if they were inlined into HTML/JSON (uncommon on PDP). */
export function pricesFromTargetHtml(html: string): {
  salePrice: number | null;
  listPrice: number | null;
} {
  const sale =
    html.match(/"current_retail"\s*:\s*([\d.]+)/i) ||
    html.match(/"formatted_current_price"\s*:\s*"\$([\d.]+)"/i);
  const list =
    html.match(/"reg_retail"\s*:\s*([\d.]+)/i) ||
    html.match(/"formatted_comparison_price"\s*:\s*"\$([\d.]+)"/i) ||
    html.match(/"regular_retail"\s*:\s*([\d.]+)/i);
  let salePrice = parseMoney(sale?.[1] ?? null);
  let listPrice = parseMoney(list?.[1] ?? null);
  if (listPrice != null && salePrice != null && listPrice <= salePrice) listPrice = null;
  return { salePrice, listPrice };
}
