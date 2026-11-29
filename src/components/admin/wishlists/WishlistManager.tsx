"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUp, Check, Loader2, Star, Trash2, X } from "lucide-react";
import type { WishlistItemView } from "@/lib/services/wishlist";
import { formatUsd, computeLowestPrice } from "@/lib/pricing/calculate";
import type { Product } from "@/lib/schemas/wishlist";

function asPublicProduct(view: WishlistItemView): Product {
  return {
    id: view.product.id,
    name: view.product.name,
    description: view.product.description,
    imageUrl: view.product.imageUrl,
    category: view.product.category,
    priority: view.item.priority,
    isTopWish: view.item.isTopWish,
    preferredColor: view.item.preferredColor,
    preferredSize: view.item.preferredSize,
    preferredVariation: view.item.preferredVariation,
    brand: view.product.brand,
    modelNumber: view.product.modelNumber,
    upc: view.product.upc,
    originalPrice: view.product.originalPrice,
    displayOrder: view.item.displayOrder,
    sourceUrl: view.product.sourceUrl,
    offers: view.offers.map((o) => ({
      id: o.id,
      retailer: o.retailer,
      price: o.price,
      shipping: o.shipping,
      currency: "USD",
      url: o.url,
      inStock: o.inStock,
      condition: o.condition,
      matchConfidence: o.matchConfidence,
      notes: o.notes,
      retrievedAt: o.retrievedAt,
      isPreferred: o.isPreferred,
    })),
    lastCheckedAt: view.product.lastCheckedAt,
    isDemo: view.product.isDemo,
    reservedByName: view.item.reservedByName ?? null,
    reservedAt: view.item.reservedAt ?? null,
    createdAt: view.product.createdAt,
    updatedAt: view.product.updatedAt,
  };
}

export function WishlistManager({
  initialItems,
  title,
}: {
  initialItems: WishlistItemView[];
  title: string;
}) {
  const [items, setItems] = useState(initialItems);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [releasingId, setReleasingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; tone: "ok" | "danger" } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  async function api(body: unknown) {
    setError(null);
    const res = await fetch("/api/admin/wishlists", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = (await res.json()) as {
      items?: WishlistItemView[];
      error?: string;
    };
    if (!res.ok) throw new Error(json.error || "Request failed");
    if (json.items) setItems(json.items);
    return json;
  }

  async function releaseItem(view: WishlistItemView) {
    if (releasingId) return;
    const reservedBy = view.item.reservedByName;
    setReleasingId(view.item.id);
    setNotice(null);
    try {
      await api({ action: "release", itemId: view.item.id });
      setToast({
        message: reservedBy
          ? `Released ${view.product.name}. It was reserved by ${reservedBy}.`
          : `Released ${view.product.name}.`,
        tone: "ok",
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not release this gift";
      setError(message);
      setToast({ message, tone: "danger" });
    } finally {
      setReleasingId(null);
    }
  }

  async function move(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const ordered = [...items];
    [ordered[index], ordered[target]] = [ordered[target], ordered[index]];
    try {
      await api({
        action: "reorder",
        orderedItemIds: ordered.map((v) => v.item.id),
      });
      setNotice("Order saved and published");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Reorder failed");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl text-pine-deep">{title}</h2>
        <p className="mt-1 text-muted">{items.length} gifts on the public list</p>
      </div>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {notice ? <p className="text-sm font-semibold text-ok">{notice}</p> : null}

      <ul className="space-y-3">
        {items.map((view, index) => {
          const product = asPublicProduct(view);
          return (
            <li
              key={view.item.id}
              className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-white p-4"
            >
              <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-ivory">
                <Image
                  src={view.product.imageUrl || "/images/decorations/profile-placeholder.svg"}
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg text-pine-deep">{view.product.name}</p>
                <p className="text-sm text-muted">
                  {view.product.category} · {formatUsd(computeLowestPrice(product))} ·{" "}
                  {view.item.priority}
                  {view.item.isTopWish ? " · Top wish" : ""}
                  {view.item.preferredSize ? ` · Size ${view.item.preferredSize}` : ""}
                  {view.item.reservedByName
                    ? ` · Reserved by ${view.item.reservedByName}`
                    : ""}
                </p>
                {(view.product.category === "Clothing" || view.item.preferredSize) && (
                  <label className="mt-2 flex items-center gap-2 text-xs font-semibold text-pine-deep">
                    Size
                    <input
                      defaultValue={view.item.preferredSize ?? ""}
                      placeholder="e.g. 7/8"
                      className="rounded-full border border-border px-3 py-1 text-xs font-normal"
                      onBlur={(e) => {
                        const next = e.target.value.trim() || null;
                        if (next === (view.item.preferredSize ?? null)) return;
                        void api({
                          action: "update",
                          itemId: view.item.id,
                          patch: { preferredSize: next },
                        }).then(() => setNotice("Size saved and published"));
                      }}
                    />
                  </label>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {view.item.reservedByName ? (
                  <button
                    type="button"
                    disabled={releasingId !== null}
                    aria-busy={releasingId === view.item.id}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-pine-deep disabled:opacity-60"
                    onClick={() => void releaseItem(view)}
                  >
                    {releasingId === view.item.id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
                    ) : null}
                    {releasingId === view.item.id ? "Releasing…" : "Release"}
                  </button>
                ) : null}
                <button
                  type="button"
                  className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold"
                  onClick={() =>
                    void api({
                      action: "update",
                      itemId: view.item.id,
                      patch: { isTopWish: !view.item.isTopWish },
                    }).then(async () => {
                      const res = await fetch("/api/admin/wishlists");
                      const json = (await res.json()) as { items: WishlistItemView[] };
                      setItems(json.items);
                      setNotice("Updated");
                    })
                  }
                >
                  <Star className="mr-1 inline h-3.5 w-3.5" />
                  Top
                </button>
                <button
                  type="button"
                  className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold"
                  onClick={() => void move(index, -1)}
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold"
                  onClick={() => void move(index, 1)}
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  className="rounded-full border border-danger/30 px-3 py-1.5 text-xs font-semibold text-danger"
                  onClick={() =>
                    void api({ action: "remove", itemId: view.item.id }).then(() =>
                      setNotice("Removed and published"),
                    )
                  }
                >
                  <Trash2 className="mr-1 inline h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {toast ? (
        <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4 sm:justify-end sm:px-6">
          <div
            role="status"
            className="pointer-events-auto flex max-w-md items-start gap-3 rounded-2xl border border-border bg-white px-4 py-3 shadow-[0_12px_40px_rgba(27,48,34,0.16)]"
          >
            {toast.tone === "ok" ? (
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-ok" aria-hidden />
            ) : null}
            <p
              className={`text-sm font-semibold ${toast.tone === "ok" ? "text-ok" : "text-danger"}`}
            >
              {toast.message}
            </p>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="ml-1 text-muted"
              aria-label="Dismiss"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
