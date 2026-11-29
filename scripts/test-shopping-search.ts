import { config } from "dotenv";
config({ path: ".env" });

import { searchProductsOnWeb } from "../src/lib/ai/product-search";
import { JULIET_SHOPPING_PROFILE } from "../src/lib/shopping/juliet-profile";
import {
  isLikelyProductPageUrl,
  isRetailProductImageUrl,
} from "../src/lib/url/retail-image";

async function probe(url: string | null | undefined) {
  if (!url) return { ok: false, status: null, final: null, err: "missing" };
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 12000);
    let res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: ctrl.signal,
      headers: {
        "user-agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        accept: "*/*",
      },
    });
    if (res.status === 405 || res.status === 403 || res.status === 401) {
      res = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: ctrl.signal,
        headers: {
          "user-agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          accept: "text/html,image/*,*/*",
        },
      });
    }
    clearTimeout(t);
    return { ok: res.ok, status: res.status, final: res.url, err: null as string | null };
  } catch (e) {
    return {
      ok: false,
      status: null,
      final: null,
      err: e instanceof Error ? e.message : String(e),
    };
  }
}

async function main() {
  const query = "Christmas outfits for girls";
  console.log("Searching:", query);
  const started = Date.now();
  const out = await searchProductsOnWeb(query, {
    ...JULIET_SHOPPING_PROFILE,
    minResults: 10,
  });
  console.log(
    JSON.stringify(
      {
        elapsedMs: Date.now() - started,
        count: out.results.length,
        warnings: out.warnings,
        usage: out.usage,
      },
      null,
      2,
    ),
  );

  const rows = [];
  for (let i = 0; i < out.results.length; i++) {
    const hit = out.results[i]!;
    const page = await probe(hit.sourceUrl);
    const img = await probe(hit.imageUrl);
    const row = {
      n: i + 1,
      name: hit.name.slice(0, 90),
      price: hit.originalPrice,
      retailer: hit.retailer,
      size: hit.preferredSize,
      sourceUrl: hit.sourceUrl,
      imageUrl: hit.imageUrl,
      likelyProductPage: isLikelyProductPageUrl(hit.sourceUrl),
      retailImageHost: isRetailProductImageUrl(hit.imageUrl),
      pageOk: page.ok,
      pageStatus: page.status,
      pageFinal: page.final,
      pageErr: page.err,
      imageOk: img.ok,
      imageStatus: img.status,
      imageErr: img.err,
    };
    rows.push(row);
    console.log(JSON.stringify(row));
  }

  const uniqueUrls = new Set(rows.map((r) => r.sourceUrl));
  console.log("\nSUMMARY");
  console.log(
    JSON.stringify(
      {
        total: rows.length,
        uniqueUrls: uniqueUrls.size,
        withPrice: rows.filter((r) => r.price != null).length,
        withImageUrl: rows.filter((r) => !!r.imageUrl).length,
        pageDead: rows.filter((r) => !r.pageOk).length,
        imageMissingOrDead: rows.filter((r) => !r.imageUrl || !r.imageOk).length,
        allHaveImageAndLiveLink: rows.every((r) => r.pageOk && r.imageOk && r.imageUrl),
        deadPages: rows
          .filter((r) => !r.pageOk)
          .map((r) => ({ n: r.n, status: r.pageStatus, err: r.pageErr, url: r.sourceUrl })),
        badImages: rows
          .filter((r) => !r.imageUrl || !r.imageOk)
          .map((r) => ({
            n: r.n,
            status: r.imageStatus,
            err: r.imageErr,
            retailHost: r.retailImageHost,
            url: r.imageUrl,
          })),
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
