const RETAIL_IMAGE_HOST_FRAGMENTS = [
  "media-amazon.com",
  "ssl-images-amazon.com",
  "images-amazon.com",
  "walmartimages.com",
  "target.com",
  "scene7.com",
  "lego.com",
  "toysrus.com",
  "shopify",
  "cdn.shop",
  "imgix.net",
  "cloudinary.com",
  "akamai",
  "abercrombie.com",
  "anf.com",
  "ulta.com",
  "sephora.com",
  "kohls.com",
  "macys.com",
  "nordstrom",
  "gap.com",
  "oldnavy",
  "disney",
  "childrensplace.com",
  "patpat.com",
  "bonniejean",
];

const BLOCKED_IMAGE_HOST_FRAGMENTS = [
  "wikipedia.org",
  "wikimedia.org",
  "wiki/",
  "britannica.com",
  "imdb.com",
  "biography.com",
  "gettyimages",
  "shutterstock",
  "facebook.com",
  "fbcdn.net",
  "instagram.com",
  "cdninstagram",
  "pinterest",
  "pinimg.com",
  "youtube.com",
  "ytimg.com",
  "tiktok.com",
  "reddit.com",
  "redd.it",
];

/**
 * Only keep images that look like retailer/product CDNs —
 * never encyclopedia/celebrity/social photos.
 */
export function isRetailProductImageUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  try {
    const host = new URL(url).hostname.toLowerCase();
    const path = new URL(url).pathname.toLowerCase();
    const hay = `${host}${path}`;
    if (BLOCKED_IMAGE_HOST_FRAGMENTS.some((frag) => hay.includes(frag))) return false;
    return RETAIL_IMAGE_HOST_FRAGMENTS.some((frag) => host.includes(frag));
  } catch {
    return false;
  }
}

const PRODUCT_PATH_HINTS = [
  "/dp/",
  "/gp/product/",
  "/ip/",
  "/p/",
  "/product/",
  "/products/",
  "/shop/product",
  "/item/",
];

const NON_PRODUCT_PATH_HINTS = [
  "/search",
  "/s/",
  "/s?",
  "/c/",
  "/browse",
  "/category",
  "/categories",
  "/collection",
  "/collections",
  "/kp/",
  "/gift-ideas",
  "/gifts/",
  "/room/",
  "/shop/c/",
  "/b/",
  "/plp/",
  "/n/",
];

/** Prefer real buyable product pages over search/category/blog URLs. */
export function isLikelyProductPageUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  try {
    const u = new URL(url);
    if (!/^https?:$/i.test(u.protocol)) return false;
    const host = u.hostname.replace(/^www\./, "").toLowerCase();
    const path = u.pathname.toLowerCase();
    if (path === "/s" || path.startsWith("/s/") || path.startsWith("/s?")) return false;
    if (NON_PRODUCT_PATH_HINTS.some((hint) => path.includes(hint))) return false;
    // Target stub without slug is often reused/hallucinated across many titles.
    if (host.includes("target.com") && /^\/p\/-+\//.test(path)) return false;
    // Prefer consumer walmart.com over business.walmart.com wholesale pages.
    if (host === "business.walmart.com") return false;
    if (PRODUCT_PATH_HINTS.some((hint) => path.includes(hint))) return true;
    // Brand shops often use slug paths without /product/
    if (path.length > 12 && !path.endsWith("/") && path.split("/").filter(Boolean).length >= 2) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

/** Canonical key so /ip/123 and /ip/slug/123 collapse. */
export function productUrlDedupeKey(url: string | null | undefined): string | null {
  if (!url) return null;
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "").toLowerCase();
    const path = u.pathname.replace(/\/+$/, "").toLowerCase();
    const amazon = path.match(/\/(?:dp|gp\/product)\/([a-z0-9]{10})/i);
    if (amazon) return `${host}/dp/${amazon[1].toLowerCase()}`;
    const walmart = path.match(/\/ip\/(?:[^/]+\/)?(\d+)/i);
    if (walmart) return `${host.includes("walmart") ? "walmart.com" : host}/ip/${walmart[1]}`;
    const target = path.match(/\/p\/(?:[^/]+\/)?(?:-\/)?a-(\d+)/i);
    if (target) return `target.com/p/A-${target[1]}`;
    return `${host}${path}`;
  } catch {
    return null;
  }
}
