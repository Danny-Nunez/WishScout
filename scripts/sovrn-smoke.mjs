#!/usr/bin/env node
/**
 * Live smoke test for Sovrn Commerce APIs.
 * Loads .env from cwd. Never prints full secrets.
 *
 * Usage: node --env-file=.env scripts/sovrn-smoke.mjs
 */
import { createHash } from "node:crypto";

const apiKey = process.env.SOVRN_API_KEY?.trim() || "";
const secretKey = process.env.SOVRN_SECRET_KEY?.trim() || "";

function mask(value) {
  if (!value) return "(missing)";
  return `len=${value.length} prefix=${JSON.stringify(value.slice(0, 4))}`;
}

console.log("SOVRN_API_KEY", mask(apiKey));
console.log("SOVRN_SECRET_KEY", mask(secretKey));

if (!apiKey) {
  console.error("Set SOVRN_API_KEY in .env");
  process.exit(1);
}

const content =
  "Gift ideas for a 9 year old girl who likes Nike shoes, Ulta makeup, Squishmallows, and cozy hoodies. Budget under $80.";
const pageUrl = `wishscout-smoke-${createHash("sha1").update(content).digest("hex").slice(0, 10)}`;

{
  const started = Date.now();
  const query = new URLSearchParams({
    apiKey,
    pageUrl,
    numProducts: "8",
    market: "usd_en",
    priceRange: "*-80",
  });
  const res = await fetch(
    `https://shopping-gallery.prd-commerce.sovrnservices.com/ai-orchestration/products?${query}`,
    {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
      },
      body: JSON.stringify({ title: "Wishscout smoke", content }),
    },
  );
  const body = await res.json().catch(() => null);
  console.log("\n[recommend]", res.status, `${Date.now() - started}ms`);
  if (Array.isArray(body)) {
    console.log(
      "products",
      body.slice(0, 3).map((p) => ({
        name: p?.name,
        salePrice: p?.salePrice,
        deepLink: typeof p?.deepLink === "string" ? p.deepLink.slice(0, 70) : null,
      })),
    );
  } else {
    console.log("body", body);
  }
}

if (secretKey) {
  const started = Date.now();
  const url = new URL(
    `https://comparisons.sovrn.com/api/affiliate/v3.5/sites/${encodeURIComponent(apiKey)}/compare/prices/usd_en/by/accuracy`,
  );
  url.searchParams.set("search-keywords", "UGG Tasman II");
  url.searchParams.set("price-range", "100-150");
  url.searchParams.set("limit", "5");
  const res = await fetch(url, {
    headers: {
      accept: "application/json",
      Authorization: `secret ${secretKey}`,
    },
  });
  const body = await res.json().catch(() => null);
  console.log("\n[compare keywords]", res.status, `${Date.now() - started}ms`);
  console.log("keys", body && typeof body === "object" ? Object.keys(body).slice(0, 12) : typeof body);

  const started2 = Date.now();
  const url2 = new URL(
    `https://comparisons.sovrn.com/api/affiliate/v3.5/sites/${encodeURIComponent(apiKey)}/compare/prices/usd_en/by/accuracy`,
  );
  url2.searchParams.set(
    "plainlink",
    "https://www.footlocker.com/product/ugg-tasman-ii-mens/74671BLK.html",
  );
  url2.searchParams.set("limit", "5");
  const res2 = await fetch(url2, {
    headers: {
      accept: "application/json",
      Authorization: `secret ${secretKey}`,
    },
  });
  const body2 = await res2.json().catch(() => null);
  console.log("\n[compare plainlink]", res2.status, `${Date.now() - started2}ms`);
  console.log(
    "keys",
    body2 && typeof body2 === "object" ? Object.keys(body2).slice(0, 12) : typeof body2,
  );
} else {
  console.log("\n[compare] skipped — set SOVRN_SECRET_KEY to test Price Comparisons");
}
