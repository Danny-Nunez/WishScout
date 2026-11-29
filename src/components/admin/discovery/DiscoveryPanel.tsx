"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, Plus, Sparkles } from "lucide-react";
import { CategorySchema } from "@/lib/schemas/wishlist";
import {
  DISCOVERY_INITIAL_SIZE,
  type DiscoveryQuery,
  type RecommendationItem,
  type RecommendationRun,
} from "@/lib/schemas/collections";
import { AI_LOADING_MESSAGES } from "@/lib/constants";
import { formatUsd } from "@/lib/pricing/calculate";
import { googleShoppingUrl } from "@/lib/url/google-shopping";
import { JULIET_SHOPPING_PROFILE } from "@/lib/shopping/juliet-profile";

const PLACEHOLDER_IMAGE = "/images/decorations/profile-placeholder.svg";
/** Start next page while user is still ~1.5 viewports above the bottom */
const PREFETCH_ROOT_MARGIN = "1400px 0px";

function DiscoveryCard({
  item,
  onAdd,
}: {
  item: RecommendationItem;
  onAdd: () => void;
}) {
  const [broken, setBroken] = useState(false);
  const imageSrc =
    broken || !item.imageUrl ? PLACEHOLDER_IMAGE : item.imageUrl;
  const shoppingUrl = googleShoppingUrl({ name: item.name, brand: item.brand });
  const primaryUrl = item.productUrl || shoppingUrl;

  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
      <div className="relative h-44 overflow-hidden bg-ivory">
        {/* eslint-disable-next-line @next/next/no-img-element -- remote/local product thumbs with onError fallback */}
        <img
          key={imageSrc}
          src={imageSrc}
          alt={item.name}
          className="h-full w-full object-contain bg-white p-2"
          loading="lazy"
          onError={() => setBroken(true)}
        />
      </div>
      <div className="space-y-2 p-4">
        <div className="flex flex-wrap gap-2">
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
              item.suggestionKind === "evidence_backed"
                ? "bg-pine-soft text-pine-deep"
                : "bg-gold-soft text-pine-deep"
            }`}
          >
            {item.suggestionKind === "evidence_backed"
              ? "Evidence-backed"
              : "AI suggestion"}
          </span>
          {item.category ? (
            <span className="rounded-full border border-border px-2 py-0.5 text-xs font-semibold">
              {item.category}
            </span>
          ) : null}
        </div>
        <h3 className="font-display text-xl text-pine-deep">
          <a
            href={primaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-2 hover:underline"
          >
            {item.name}
          </a>
        </h3>
        <p className="line-clamp-3 text-sm text-muted">{item.description}</p>
        <p className="text-sm font-semibold">
          {formatUsd(item.advertisedPrice)}
          {item.retailer ? ` · ${item.retailer}` : ""}
        </p>
        <p className="text-xs text-muted">{item.recommendationReason}</p>
        {item.popularityEvidence ? (
          <p className="text-xs text-muted">
            Popularity: {item.popularityEvidence.summary}
            {!item.popularityEvidence.verified ? " (unverified)" : ""}
          </p>
        ) : null}
        <div className="flex flex-wrap gap-2 pt-1">
          {item.productUrl ? (
            <a
              href={item.productUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold"
            >
              View source
            </a>
          ) : null}
          <a
            href={shoppingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-pine-deep"
          >
            Shop on Google
          </a>
          <button
            type="button"
            disabled={item.status === "added"}
            onClick={onAdd}
            className="inline-flex items-center gap-1 rounded-full bg-cranberry px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50"
          >
            <Plus className="h-3.5 w-3.5" />
            {item.status === "added" ? "Added" : "Add to Juliet’s wishlist"}
          </button>
        </div>
      </div>
    </article>
  );
}

const DEFAULT_QUERY: DiscoveryQuery = {
  ageMin: JULIET_SHOPPING_PROFILE.ageMin,
  ageMax: JULIET_SHOPPING_PROFILE.ageMax,
  genderPreference: JULIET_SHOPPING_PROFILE.genderPreference,
  interests: ["toys", "arts", "clothes", "shoes", "squishy fidgets"],
  country: JULIET_SHOPPING_PROFILE.country,
  occasion: JULIET_SHOPPING_PROFILE.occasion,
  minBudget: JULIET_SHOPPING_PROFILE.minBudget,
  maxBudget: 100,
  shoeSize: JULIET_SHOPPING_PROFILE.shoeSize,
  clothingSize: JULIET_SHOPPING_PROFILE.clothingSize,
  categories: [],
  preferredRetailers: JULIET_SHOPPING_PROFILE.preferredRetailers,
  retailerCategoryUrl: null,
  count: DISCOVERY_INITIAL_SIZE,
};

export function DiscoveryPanel({ initialRuns }: { initialRuns: RecommendationRun[] }) {
  const [query, setQuery] = useState<DiscoveryQuery>(DEFAULT_QUERY);
  const [interestText, setInterestText] = useState(DEFAULT_QUERY.interests.join(", "));
  const [run, setRun] = useState<RecommendationRun | null>(initialRuns[0] ?? null);
  const [busy, setBusy] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [exhausted, setExhausted] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const loadingMoreRef = useRef(false);

  const buildQuery = useCallback((): DiscoveryQuery => {
    return {
      ...query,
      count: DISCOVERY_INITIAL_SIZE,
      interests: interestText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };
  }, [interestText, query]);

  async function generate(forceRefresh = false) {
    setBusy(true);
    setError(null);
    setNotice(null);
    setExhausted(false);
    const timer = window.setInterval(() => {
      setMessageIndex((i) => (i + 1) % AI_LOADING_MESSAGES.length);
    }, 1600);
    try {
      const res = await fetch("/api/admin/discovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "generate",
          query: buildQuery(),
          forceRefresh,
        }),
      });
      const json = (await res.json()) as { run?: RecommendationRun; error?: string };
      if (!res.ok || !json.run) throw new Error(json.error || "Discovery failed");
      setRun(json.run);
      setNotice(
        json.run.cached
          ? "Loaded cached research — scroll for more (scroll loads fresh pages)."
          : buildQuery().retailerCategoryUrl
            ? "Retailer products ready — review the preview and add any card to Juliet’s list."
            : "Recommendations ready — scroll down for more, or add any card to Juliet’s list.",
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Discovery failed");
    } finally {
      window.clearInterval(timer);
      setBusy(false);
    }
  }

  const loadMore = useCallback(async () => {
    if (!run || busy || loadingMoreRef.current || exhausted) return;
    loadingMoreRef.current = true;
    setLoadingMore(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/discovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "loadMore", runId: run.id }),
      });
      const json = (await res.json()) as {
        run?: RecommendationRun;
        added?: number;
        exhausted?: boolean;
        error?: string;
      };
      if (!res.ok || !json.run) throw new Error(json.error || "Could not load more");
      setRun(json.run);
      if (json.exhausted || (json.added ?? 0) === 0) {
        setExhausted(true);
        setNotice("No more unique recommendations found for these filters right now.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load more");
      // Stop auto-retry loops on budget/auth errors
      if (err instanceof Error && /budget|Unauthorized|402/i.test(err.message)) {
        setExhausted(true);
      }
    } finally {
      loadingMoreRef.current = false;
      setLoadingMore(false);
    }
  }, [busy, exhausted, run]);

  useEffect(() => {
    if (!run || exhausted || busy) return;
    const node = sentinelRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          void loadMore();
        }
      },
      { root: null, rootMargin: PREFETCH_ROOT_MARGIN, threshold: 0 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [busy, exhausted, loadMore, run]);

  async function addItem(recommendationId: string) {
    if (!run) return;
    setError(null);
    try {
      const res = await fetch("/api/admin/discovery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "add",
          runId: run.id,
          recommendationId,
        }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Add failed");
      setRun({
        ...run,
        items: run.items.map((item) =>
          item.id === recommendationId ? { ...item, status: "added" } : item,
        ),
      });
      setNotice("Added to Juliet’s wishlist and published.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Add failed");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl text-pine-deep">Gift discovery</h2>
        <p className="mt-1 text-muted">
          Paste a Target or Macy&apos;s toy category/search URL for grounded discovery, or leave
          it blank to fall back to AI research. Click any card to add it to Juliet&apos;s list.
        </p>
      </div>

      <section className="rounded-2xl border border-border bg-white p-5 shadow-sm">
        <div className="grid gap-3 md:grid-cols-3">
          <label className="text-sm font-semibold md:col-span-3">
            Target or Macy&apos;s toy category/search URL
            <input
              className="mt-1 w-full rounded-xl border border-border px-3 py-2"
              placeholder="https://www.target.com/c/toys/... or https://www.macys.com/shop/kids/toys/..."
              value={query.retailerCategoryUrl ?? ""}
              onChange={(e) =>
                setQuery({
                  ...query,
                  retailerCategoryUrl: e.target.value.trim() ? e.target.value.trim() : null,
                })
              }
            />
          </label>
          <label className="text-sm font-semibold">
            Age min
            <input
              type="number"
              min={0}
              className="mt-1 w-full rounded-xl border border-border px-3 py-2"
              value={query.ageMin}
              onChange={(e) => setQuery({ ...query, ageMin: Number(e.target.value) })}
            />
          </label>
          <label className="text-sm font-semibold">
            Age max
            <input
              type="number"
              min={0}
              className="mt-1 w-full rounded-xl border border-border px-3 py-2"
              value={query.ageMax}
              onChange={(e) => setQuery({ ...query, ageMax: Number(e.target.value) })}
            />
          </label>
          <label className="text-sm font-semibold">
            Gender preference
            <select
              className="mt-1 w-full rounded-xl border border-border px-3 py-2"
              value={query.genderPreference}
              onChange={(e) =>
                setQuery({
                  ...query,
                  genderPreference: e.target.value as DiscoveryQuery["genderPreference"],
                })
              }
            >
              <option value="girl">Girl</option>
              <option value="boy">Boy</option>
              <option value="unisex">Unisex</option>
              <option value="unspecified">Unspecified</option>
            </select>
          </label>
          <label className="text-sm font-semibold md:col-span-2">
            Interests (comma separated)
            <input
              className="mt-1 w-full rounded-xl border border-border px-3 py-2"
              value={interestText}
              onChange={(e) => setInterestText(e.target.value)}
            />
          </label>
          <label className="text-sm font-semibold">
            Occasion
            <input
              className="mt-1 w-full rounded-xl border border-border px-3 py-2"
              value={query.occasion}
              onChange={(e) => setQuery({ ...query, occasion: e.target.value })}
            />
          </label>
          <label className="text-sm font-semibold">
            Min budget
            <input
              type="number"
              min={0}
              className="mt-1 w-full rounded-xl border border-border px-3 py-2"
              value={query.minBudget ?? ""}
              onChange={(e) =>
                setQuery({
                  ...query,
                  minBudget: e.target.value === "" ? null : Number(e.target.value),
                })
              }
            />
          </label>
          <label className="text-sm font-semibold">
            Max budget
            <input
              type="number"
              min={0}
              className="mt-1 w-full rounded-xl border border-border px-3 py-2"
              value={query.maxBudget ?? ""}
              onChange={(e) =>
                setQuery({
                  ...query,
                  maxBudget: e.target.value === "" ? null : Number(e.target.value),
                })
              }
            />
          </label>
          <label className="text-sm font-semibold">
            Shoe size (US kids)
            <input
              className="mt-1 w-full rounded-xl border border-border px-3 py-2"
              placeholder="e.g. 13C, 1Y, 2"
              value={query.shoeSize ?? ""}
              onChange={(e) =>
                setQuery({
                  ...query,
                  shoeSize: e.target.value.trim() ? e.target.value : null,
                })
              }
            />
          </label>
          <label className="text-sm font-semibold">
            Clothing size
            <input
              className="mt-1 w-full rounded-xl border border-border px-3 py-2"
              placeholder="e.g. 7/8, S, M, 10"
              value={query.clothingSize ?? ""}
              onChange={(e) =>
                setQuery({
                  ...query,
                  clothingSize: e.target.value.trim() ? e.target.value : null,
                })
              }
            />
          </label>
          <label className="text-sm font-semibold md:col-span-3">
            Categories (optional)
            <div className="mt-2 flex flex-wrap gap-2">
              {CategorySchema.options.map((cat) => {
                const active = query.categories.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() =>
                      setQuery({
                        ...query,
                        categories: active
                          ? query.categories.filter((c) => c !== cat)
                          : [...query.categories, cat],
                      })
                    }
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      active ? "bg-pine text-white" : "border border-border"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </label>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            disabled={busy || loadingMore}
            onClick={() => void generate(false)}
            className="inline-flex items-center gap-2 rounded-full bg-pine px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            {query.retailerCategoryUrl ? "Fetch retailer products" : "Generate recommendations"}
          </button>
          <button
            type="button"
            disabled={busy || loadingMore}
            onClick={() => void generate(true)}
            className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold disabled:opacity-50"
          >
            Force refresh
          </button>
        </div>

        {busy ? (
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-pine-deep">
            <Loader2 className="h-4 w-4 animate-spin" />
            {AI_LOADING_MESSAGES[messageIndex]}
          </p>
        ) : null}
        {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
        {notice ? <p className="mt-3 text-sm font-semibold text-ok">{notice}</p> : null}
      </section>

      {run ? (
        <>
          <p className="text-sm text-muted">
            Showing {run.items.length} recommendation{run.items.length === 1 ? "" : "s"}
            {exhausted
              ? " · end of results"
              : loadingMore
                ? " · fetching more in the background…"
                : " · more loads as you scroll"}
          </p>
          <section className="grid gap-4 md:grid-cols-2">
            {run.items.map((item) => (
              <DiscoveryCard
                key={`${item.id}:${item.imageUrl ?? ""}`}
                item={item}
                onAdd={() => void addItem(item.id)}
              />
            ))}
          </section>

          <div ref={sentinelRef} className="flex min-h-16 items-center justify-center py-6">
            {loadingMore ? (
              <p className="inline-flex items-center gap-2 text-sm text-pine-deep">
                <Loader2 className="h-4 w-4 animate-spin" />
                Loading more recommendations…
              </p>
            ) : exhausted ? (
              <p className="text-sm text-muted">You’ve reached the end for this search.</p>
            ) : (
              <p className="text-sm text-muted">Getting close to the end prefetches the next batch…</p>
            )}
          </div>
        </>
      ) : null}
    </div>
  );
}
