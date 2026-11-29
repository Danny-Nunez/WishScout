/**
 * Build a clean Google Shopping-mode URL (udm=50).
 * No tracking params — just q + shopping mode.
 */
export function googleShoppingUrl(params: {
  name: string;
  brand?: string | null;
}): string {
  const name = params.name.trim();
  const brand = params.brand?.trim() || "";
  const product = [brand, name].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
  const query = product
    ? `I am shopping for ${product}`
    : "I am shopping for gifts";
  const url = new URL("https://www.google.com/search");
  url.searchParams.set("q", query);
  url.searchParams.set("udm", "50");
  return url.toString();
}
