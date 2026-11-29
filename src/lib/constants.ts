export const BRAND = {
  name: "WishScouts",
  company: "Agent Right Fit LLC",
  tagline: "AI-powered wishlist & price comparison",
} as const;

export const PRICE_FILTERS = [
  { id: "all", label: "All prices", min: null, max: null },
  { id: "under-25", label: "Under $25", min: null, max: 25 },
  { id: "25-50", label: "$25 – $50", min: 25, max: 50 },
  { id: "50-100", label: "$50 – $100", min: 50, max: 100 },
  { id: "100-plus", label: "$100+", min: 100, max: null },
] as const;

export const AI_LOADING_MESSAGES = [
  "Reading product details…",
  "Checking reputable retailers…",
  "Matching brand, size, and color…",
  "Comparing advertised prices…",
  "Verifying offer links…",
  "Almost done — preparing your review…",
] as const;
