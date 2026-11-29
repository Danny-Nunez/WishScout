"use client";

import { useState } from "react";
import type { CatalogProduct, PriceHistoryRecord, ProductOfferRecord } from "@/lib/schemas/collections";
import { formatUsd } from "@/lib/pricing/calculate";

export function PricesPanel({
  initialProducts,
  initialOffers,
  initialHistory,
  lastAutomaticCheck = null,
}: {
  initialProducts: CatalogProduct[];
  initialOffers: ProductOfferRecord[];
  initialHistory: PriceHistoryRecord[];
  lastAutomaticCheck?: string | null;
}) {
  const [products, setProducts] = useState(initialProducts);
  const [offers, setOffers] = useState(initialOffers);
  const [history, setHistory] = useState(initialHistory);
  const [selected, setSelected] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function reload() {
    const latest = await fetch("/api/admin/prices").then(
      (r) =>
        r.json() as Promise<{
          products: CatalogProduct[];
          offers: ProductOfferRecord[];
          history: PriceHistoryRecord[];
        }>,
    );
    setProducts(latest.products);
    setOffers(latest.offers);
    setHistory(latest.history);
  }

  async function refresh(payload: {
    productIds?: string[];
    wishlistOnly?: boolean;
  }) {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/prices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        error?: string;
        refreshed?: number;
        results?: Array<{
          productId: string;
          ok: boolean;
          salePrice: number | null;
          listPrice: number | null;
          source: string;
          error?: string;
        }>;
      };
      if (!res.ok) throw new Error(json.error || "Refresh failed");
      await reload();
      const failed = (json.results ?? []).filter((row) => !row.ok);
      setNotice(
        `Updated ${json.refreshed ?? 0} product price${(json.refreshed ?? 0) === 1 ? "" : "s"} from live pages${
          failed.length ? ` · ${failed.length} failed` : ""
        }.`,
      );
      if (failed.length) {
        setError(failed.map((row) => row.error || "Failed").join(" · "));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Refresh failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-3xl text-pine-deep">Prices</h2>
          <p className="mt-1 text-muted">
            Ping retailer pages for today’s sale price and original/list price when available.
            Each morning at 8:00 AM Eastern, while this server is running, every wishlist gift is
            checked for the current sale price and for other retailers that carry it.
            {lastAutomaticCheck ? ` Last automatic check: ${lastAutomaticCheck}.` : ""}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => void refresh({ wishlistOnly: true })}
            className="rounded-full bg-pine px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {busy ? "Checking…" : "Check wishlist prices today"}
          </button>
          <button
            type="button"
            disabled={busy || !selected.length}
            onClick={() => void refresh({ productIds: selected })}
            className="rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-pine-deep disabled:opacity-50"
          >
            Refresh selected
          </button>
        </div>
      </div>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {notice ? <p className="text-sm font-semibold text-ok">{notice}</p> : null}

      <ul className="space-y-3">
        {products.map((product) => {
          const productOffers = offers.filter((o) => o.productId === product.id);
          const preferred =
            productOffers.find((o) => o.isPreferred) ?? productOffers[0] ?? null;
          const sale = preferred?.price ?? null;
          const list = product.originalPrice;
          const onSale = sale != null && list != null && list > sale;
          return (
            <li key={product.id} className="rounded-2xl border border-border bg-white p-4">
              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  className="mt-1"
                  checked={selected.includes(product.id)}
                  onChange={(e) =>
                    setSelected((prev) =>
                      e.target.checked
                        ? [...prev, product.id]
                        : prev.filter((id) => id !== product.id),
                    )
                  }
                />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg">{product.name}</p>
                  <p className="text-sm text-muted">
                    {onSale ? (
                      <>
                        <span className="font-semibold text-ok">Sale {formatUsd(sale)}</span>
                        {" · "}
                        <span className="line-through">Was {formatUsd(list)}</span>
                      </>
                    ) : (
                      <>Current {formatUsd(sale ?? list)}</>
                    )}
                    {product.lastCheckedAt
                      ? ` · Checked ${new Date(product.lastCheckedAt).toLocaleString()}`
                      : " · Not checked yet"}
                  </p>
                  <ul className="mt-2 space-y-1 text-sm">
                    {productOffers.map((offer) => (
                      <li key={offer.id}>
                        {offer.retailer}: {formatUsd(offer.price)}
                        {offer.shipping != null ? ` + ${formatUsd(offer.shipping)} ship` : ""}
                        {offer.isPreferred ? " · preferred" : ""}
                      </li>
                    ))}
                  </ul>
                </div>
              </label>
            </li>
          );
        })}
      </ul>

      <section className="rounded-2xl border border-border bg-white p-4">
        <h3 className="font-display text-xl">Recent price history</h3>
        <ul className="mt-3 space-y-2 text-sm">
          {history.slice(0, 20).map((row) => (
            <li key={row.id} className="flex justify-between gap-3 border-b border-border/60 py-2">
              <span>
                {row.retailer} · {formatUsd(row.price)} · {row.source}
              </span>
              <span className="text-muted">{new Date(row.observedAt).toLocaleString()}</span>
            </li>
          ))}
          {history.length === 0 ? (
            <li className="text-muted">No history yet. Check wishlist prices to start tracking.</li>
          ) : null}
        </ul>
      </section>
    </div>
  );
}
