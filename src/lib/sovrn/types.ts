export type SovrnConfig = {
  apiKey: string;
  secretKey: string | null;
};

export type SovrnRecommendParams = {
  content: string;
  pageUrl: string;
  title?: string;
  numProducts?: number;
  market?: string;
  priceRange?: string;
  includeMerchants?: string;
  excludeMerchants?: string;
  cuid?: string;
};

export type SovrnCompareParams = {
  barcode?: string;
  plainlink?: string;
  searchKeywords?: string;
  excludeKeywords?: string;
  priceRange?: string;
  limit?: number;
  market?: string;
  epcSort?: boolean;
  sid?: string;
};

/** Normalized product used across Wishscout search / discovery / compare. */
export type SovrnProductHit = {
  name: string;
  brand: string | null;
  description: string | null;
  imageUrl: string | null;
  sourceUrl: string | null;
  retailer: string | null;
  originalPrice: number | null;
  salePrice: number | null;
  inStock: boolean | null;
  deepLink: string | null;
};

export type SovrnOfferHit = {
  retailer: string;
  price: number;
  shipping: number | null;
  url: string;
  inStock: boolean | null;
  currency: string;
  imageUrl: string | null;
  productName: string | null;
  brand: string | null;
  condition: "new" | "used" | "refurbished" | "unknown";
};

export class SovrnApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "SovrnApiError";
    this.status = status;
  }
}
