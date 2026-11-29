"use client";

import { useMemo, useState } from "react";
import { Loader2, Link2, Pencil, Plus, Search, X } from "lucide-react";
import { CategorySchema, type Category } from "@/lib/schemas/wishlist";
import type { CatalogProduct } from "@/lib/schemas/collections";
import { formatUsd } from "@/lib/pricing/calculate";
import { JULIET_SHOPPING_PROFILE } from "@/lib/shopping/juliet-profile";
import { googleShoppingUrl } from "@/lib/url/google-shopping";

type DraftForm = {
  sourceUrl: string;
  name: string;
  description: string;
  brand: string;
  category: Category;
  originalPrice: string;
  imageUrl: string;
  preferredSize: string;
  preferredColor: string;
};

type SearchHit = {
  name: string;
  brand: string | null;
  description: string;
  category: Category | null;
  originalPrice: number | null;
  imageUrl: string | null;
  sourceUrl: string | null;
  retailer: string | null;
  preferredSize: string | null;
  whyMatch: string | null;
};

type PanelMode = "browse" | "add" | "search";

const emptyDraft = (): DraftForm => ({
  sourceUrl: "",
  name: "",
  description: "",
  brand: "",
  category: "Other",
  originalPrice: "",
  imageUrl: "",
  preferredSize: "",
  preferredColor: "",
});

function needsSize(category: Category) {
  return category === "Clothing" || category === "Shoes";
}

function sortNewest(products: CatalogProduct[]) {
  return [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

function draftFromProduct(
  product: CatalogProduct,
  preferredSize?: string | null,
  preferredColor?: string | null,
): DraftForm {
  return {
    sourceUrl: product.sourceUrl ?? "",
    name: product.name,
    description: product.description ?? "",
    brand: product.brand ?? "",
    category: product.category,
    originalPrice: product.originalPrice != null ? String(product.originalPrice) : "",
    imageUrl: product.imageUrl ?? "",
    preferredSize: preferredSize ?? "",
    preferredColor: preferredColor ?? "",
  };
}

export function ProductsPanel({
  initialProducts,
  initialPreferredSizes = {},
  initialPreferredColors = {},
}: {
  initialProducts: CatalogProduct[];
  initialPreferredSizes?: Record<string, string | null>;
  initialPreferredColors?: Record<string, string | null>;
}) {
  const [products, setProducts] = useState(() => sortNewest(initialProducts));
  const [preferredSizes, setPreferredSizes] = useState<Record<string, string | null>>(
    initialPreferredSizes,
  );
  const [preferredColors, setPreferredColors] = useState<Record<string, string | null>>(
    initialPreferredColors,
  );
  const [mode, setMode] = useState<PanelMode>("browse");
  const [draft, setDraft] = useState<DraftForm>(emptyDraft);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [urlInput, setUrlInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchHit[]>([]);
  const [searchWarnings, setSearchWarnings] = useState<string[]>([]);
  const [fetching, setFetching] = useState(false);
  const [searching, setSearching] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [warnings, setWarnings] = useState<string[]>([]);

  const productCount = useMemo(() => products.length, [products.length]);
  const isEditing = Boolean(editingId);
  const showComposer = mode === "add" || mode === "search" || isEditing;

  async function refresh() {
    const res = await fetch("/api/admin/catalog");
    const json = (await res.json()) as {
      products?: CatalogProduct[];
      preferredSizes?: Record<string, string | null>;
      preferredColors?: Record<string, string | null>;
      error?: string;
    };
    if (!res.ok) throw new Error(json.error || "Could not refresh catalog");
    setProducts(sortNewest(json.products ?? []));
    setPreferredSizes(json.preferredSizes ?? {});
    setPreferredColors(json.preferredColors ?? {});
  }

  function normalizeProductUrl(raw: string): string | null {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^[a-z0-9.-]+\.[a-z]{2,}\//i.test(trimmed) || /^www\./i.test(trimmed)) {
      return `https://${trimmed}`;
    }
    return trimmed;
  }

  function openAdd() {
    setError(null);
    setNotice(null);
    setWarnings([]);
    setSearchResults([]);
    setSearchWarnings([]);
    setEditingId(null);
    setDraft(emptyDraft());
    setUrlInput("");
    setMode("add");
  }

  function openSearch() {
    setError(null);
    setNotice(null);
    setWarnings([]);
    setEditingId(null);
    setDraft(emptyDraft());
    setUrlInput("");
    setMode("search");
  }

  function closeComposer() {
    setMode("browse");
    setEditingId(null);
    setDraft(emptyDraft());
    setUrlInput("");
    setSearchQuery("");
    setSearchResults([]);
    setSearchWarnings([]);
    setWarnings([]);
    setError(null);
    setNotice(null);
  }

  function startEdit(product: CatalogProduct) {
    setError(null);
    setNotice(null);
    setWarnings([]);
    setSearchResults([]);
    setSearchWarnings([]);
    setEditingId(product.id);
    setDraft(
      draftFromProduct(
        product,
        preferredSizes[product.id],
        preferredColors[product.id],
      ),
    );
    setUrlInput(product.sourceUrl ?? "");
    setMode("add");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function applySearchHit(hit: SearchHit) {
    setDraft({
      sourceUrl: hit.sourceUrl ?? "",
      name: hit.name,
      description: hit.description || "",
      brand: hit.brand || "",
      category: hit.category ?? "Other",
      originalPrice: hit.originalPrice != null ? String(hit.originalPrice) : "",
      imageUrl: hit.imageUrl || "",
      preferredSize: hit.preferredSize || "",
      preferredColor: "",
    });
    setUrlInput(hit.sourceUrl ?? "");
    setWarnings([]);
    setNotice(
      `Loaded “${hit.name}” from web search — review the details, then add it to the active wishlist.`,
    );
    setMode("add");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function fetchFromUrl() {
    setError(null);
    setNotice(null);
    setWarnings([]);
    const url = normalizeProductUrl(urlInput || draft.sourceUrl);
    if (!url) {
      setError("Paste a product URL in the box above, then click Fill from URL.");
      return;
    }
    setUrlInput(url);
    setFetching(true);
    try {
      const res = await fetch("/api/admin/catalog/from-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const json = (await res.json()) as {
        draft?: {
          name: string;
          description: string;
          brand: string | null;
          category: Category | null;
          originalPrice: number | null;
          imageUrl: string | null;
          sourceUrl: string;
          preferredSize?: string | null;
          preferredColor?: string | null;
          warnings: string[];
        };
        error?: string;
      };
      if (!res.ok || !json.draft) throw new Error(json.error || "Could not read that URL");

      setDraft((prev) => ({
        sourceUrl: json.draft!.sourceUrl || url,
        name: json.draft!.name || prev.name,
        description: json.draft!.description || prev.description,
        brand: json.draft!.brand || prev.brand,
        category: json.draft!.category ?? prev.category,
        originalPrice:
          json.draft!.originalPrice != null
            ? String(json.draft!.originalPrice)
            : prev.originalPrice,
        // Prefer freshly extracted image so colorway updates replace a wrong photo.
        imageUrl: json.draft!.imageUrl || prev.imageUrl,
        preferredSize: json.draft!.preferredSize || prev.preferredSize,
        preferredColor: json.draft!.preferredColor || prev.preferredColor,
      }));
      setWarnings(json.draft.warnings ?? []);
      setNotice(
        isEditing
          ? "Fields updated from the URL — review them, then save changes."
          : "Fields filled from the URL — review them, then click Add to wishlist.",
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not read that URL");
    } finally {
      setFetching(false);
    }
  }

  async function runWebSearch() {
    setError(null);
    setNotice(null);
    setSearchWarnings([]);
    const query = searchQuery.trim();
    if (query.length < 2) {
      setError("Enter a shopping request (e.g. Christmas outfits).");
      return;
    }
    setSearching(true);
    try {
      const res = await fetch("/api/admin/catalog/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query,
          context: {
            ageMin: JULIET_SHOPPING_PROFILE.ageMin,
            ageMax: JULIET_SHOPPING_PROFILE.ageMax,
            genderPreference: JULIET_SHOPPING_PROFILE.genderPreference,
            occasion: JULIET_SHOPPING_PROFILE.occasion,
            clothingSize: JULIET_SHOPPING_PROFILE.clothingSize,
            shoeSize: JULIET_SHOPPING_PROFILE.shoeSize,
            minBudget: JULIET_SHOPPING_PROFILE.minBudget,
            maxBudget: JULIET_SHOPPING_PROFILE.maxBudget,
            preferredRetailers: JULIET_SHOPPING_PROFILE.preferredRetailers,
            minResults: 10,
          },
        }),
      });
      const json = (await res.json()) as {
        results?: SearchHit[];
        warnings?: string[];
        error?: string;
      };
      if (!res.ok) throw new Error(json.error || "Search failed");
      setSearchResults(json.results ?? []);
      setSearchWarnings(json.warnings ?? []);
      setNotice(
        (json.results?.length ?? 0) > 0
          ? `Found ${json.results!.length} products — pick one to add.`
          : "No shoppable products found. Try a more specific product name.",
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Search failed");
      setSearchResults([]);
    } finally {
      setSearching(false);
    }
  }

  async function saveProduct(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    if (!draft.name.trim()) {
      setError("Product name is required before saving.");
      return;
    }
    const priceRaw = draft.originalPrice.trim();
    const originalPrice = priceRaw === "" ? null : Number(priceRaw);
    if (priceRaw !== "" && !Number.isFinite(originalPrice)) {
      setError("Price must be a valid number.");
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        const res = await fetch("/api/admin/catalog", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: editingId,
            preferredSize: draft.preferredSize.trim() || null,
            preferredColor: draft.preferredColor.trim() || null,
            patch: {
              name: draft.name.trim(),
              description: draft.description.trim(),
              category: draft.category,
              brand: draft.brand.trim() || null,
              originalPrice,
              imageUrl: draft.imageUrl.trim() || null,
              sourceUrl: draft.sourceUrl.trim() || null,
            },
          }),
        });
        const json = (await res.json()) as {
          product?: CatalogProduct;
          preferredSize?: string | null;
          preferredColor?: string | null;
          error?: string;
        };
        if (!res.ok) throw new Error(json.error || "Update failed");
        const updatedName = json.product?.name ?? draft.name;
        if (json.product) {
          setProducts((prev) =>
            sortNewest(prev.map((p) => (p.id === json.product!.id ? json.product! : p))),
          );
          setPreferredSizes((prev) => ({
            ...prev,
            [json.product!.id]:
              json.preferredSize ?? (draft.preferredSize.trim() || null),
          }));
          setPreferredColors((prev) => ({
            ...prev,
            [json.product!.id]:
              json.preferredColor ?? (draft.preferredColor.trim() || null),
          }));
        } else {
          await refresh();
        }
        const message = `Updated “${updatedName}”.`;
        closeComposer();
        setNotice(message);
        return;
      }

      const res = await fetch("/api/admin/catalog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: draft.name.trim(),
          description: draft.description.trim(),
          category: draft.category,
          brand: draft.brand.trim() || null,
          originalPrice,
          imageUrl: draft.imageUrl.trim() || null,
          sourceUrl: draft.sourceUrl.trim() || null,
          preferredSize: draft.preferredSize.trim() || null,
          preferredColor: draft.preferredColor.trim() || null,
          addToWishlist: true,
        }),
      });
      const json = (await res.json()) as {
        product?: CatalogProduct;
        addedToWishlist?: boolean;
        error?: string;
      };
      if (!res.ok) throw new Error(json.error || "Create failed");
      if (json.product) {
        setProducts((prev) =>
          sortNewest([json.product!, ...prev.filter((p) => p.id !== json.product!.id)]),
        );
        setPreferredSizes((prev) => ({
          ...prev,
          [json.product!.id]: draft.preferredSize.trim() || null,
        }));
        setPreferredColors((prev) => ({
          ...prev,
          [json.product!.id]: draft.preferredColor.trim() || null,
        }));
      } else {
        await refresh();
      }
      const addedName = json.product?.name ?? "product";
      const message = json.addedToWishlist
        ? `Added “${addedName}” to the catalog and active wishlist.`
        : `Added “${addedName}” to the catalog.`;
      closeComposer();
      setNotice(message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this catalog product?")) return;
    setError(null);
    try {
      const res = await fetch(`/api/admin/catalog?id=${id}`, { method: "DELETE" });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Delete failed");
      setProducts((prev) => prev.filter((p) => p.id !== id));
      if (editingId === id) closeComposer();
      setNotice("Product deleted.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-3xl text-pine-deep">Product catalog</h2>
          <p className="mt-1 text-muted">
            Add with a product URL, or search the web by company / product name. {productCount}{" "}
            products in catalog.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={openAdd}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold ${
              mode === "add" && !isEditing
                ? "bg-cranberry text-white"
                : "border border-border bg-white text-pine-deep"
            }`}
          >
            <Plus className="h-4 w-4" />
            Add product
          </button>
          <button
            type="button"
            onClick={openSearch}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold ${
              mode === "search"
                ? "bg-pine text-white"
                : "border border-border bg-white text-pine-deep"
            }`}
          >
            <Search className="h-4 w-4" />
            Search product
          </button>
        </div>
      </div>

      {!showComposer && error ? (
        <p className="rounded-xl bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>
      ) : null}
      {!showComposer && notice ? (
        <p className="rounded-xl bg-ok/15 px-3 py-2 text-sm font-semibold text-ok">{notice}</p>
      ) : null}

      {mode === "search" ? (
        <section className="space-y-4 rounded-2xl border border-border bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-xl text-pine-deep">Shopping search</h3>
              <p className="text-sm text-muted">
                Results match your query first. Active profile (ages{" "}
                {JULIET_SHOPPING_PROFILE.ageMin}–{JULIET_SHOPPING_PROFILE.ageMax}
                {", "}
                {JULIET_SHOPPING_PROFILE.genderPreference}) is used as secondary context — clothing
                size {JULIET_SHOPPING_PROFILE.clothingSize} only for outfit searches.
              </p>
            </div>
            <button
              type="button"
              onClick={closeComposer}
              className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-semibold"
            >
              <X className="h-3.5 w-3.5" />
              Close
            </button>
          </div>

          <div className="flex flex-col gap-2 md:flex-row">
            <input
              type="search"
              placeholder="e.g. Christmas outfits for girls…"
              className="w-full flex-1 rounded-xl border border-border px-3 py-2"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  void runWebSearch();
                }
              }}
            />
            <button
              type="button"
              disabled={searching}
              onClick={() => void runWebSearch()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-pine px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {searching ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
              {searching ? "Searching…" : "Find products"}
            </button>
          </div>

          {searchWarnings.length > 0 ? (
            <ul className="space-y-1 rounded-xl bg-gold-soft/40 px-3 py-2 text-sm text-pine-deep">
              {searchWarnings.map((warning) => (
                <li key={warning}>• {warning}</li>
              ))}
            </ul>
          ) : null}
          {error ? (
            <p className="rounded-xl bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>
          ) : null}
          {notice ? (
            <p className="rounded-xl bg-ok/15 px-3 py-2 text-sm font-semibold text-ok">{notice}</p>
          ) : null}

          {searchResults.length > 0 ? (
            <ul className="space-y-4">
              {searchResults.map((hit, index) => (
                <li
                  key={`${hit.sourceUrl ?? hit.name}-${index}`}
                  className="grid gap-4 border-b border-border/70 pb-4 last:border-0 sm:grid-cols-[120px_1fr_auto] sm:items-start"
                >
                  <div className="relative aspect-[3/4] w-full max-w-[120px] overflow-hidden rounded-lg bg-ivory">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={hit.imageUrl || "/images/decorations/profile-placeholder.svg"}
                      alt=""
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        const el = e.currentTarget;
                        if (el.src.includes("profile-placeholder.svg")) return;
                        el.src = "/images/decorations/profile-placeholder.svg";
                      }}
                    />
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <p className="font-display text-lg leading-snug text-pine-deep">{hit.name}</p>
                    <p className="text-base font-semibold text-pine-deep">
                      {hit.originalPrice != null ? formatUsd(hit.originalPrice) : "Price TBD"}
                    </p>
                    <p className="text-sm text-muted">
                      {[hit.retailer || hit.brand, hit.preferredSize ? `Size ${hit.preferredSize}` : null]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    {hit.description || hit.whyMatch ? (
                      <p className="text-sm text-muted">{hit.description || hit.whyMatch}</p>
                    ) : null}
                    <div className="flex flex-wrap gap-3 pt-1">
                      {hit.sourceUrl ? (
                        <a
                          href={hit.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-semibold text-pine-deep underline"
                        >
                          View product
                        </a>
                      ) : null}
                      <a
                        href={googleShoppingUrl({ name: hit.name, brand: hit.brand })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-pine-deep underline"
                      >
                        Shop on Google
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => applySearchHit(hit)}
                    className="self-start rounded-full bg-cranberry px-4 py-2 text-sm font-semibold text-white"
                  >
                    Use this
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}

      {showComposer && mode !== "search" ? (
        <section className="space-y-4 rounded-2xl border border-border bg-white p-5 shadow-sm">
          {isEditing ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-pine/10 px-3 py-2 text-sm text-pine-deep">
              <span className="font-semibold">Editing product</span>
              <button
                type="button"
                onClick={closeComposer}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-3 py-1 text-xs font-semibold"
              >
                <X className="h-3.5 w-3.5" />
                Cancel edit
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl text-pine-deep">Add product</h3>
              <button
                type="button"
                onClick={closeComposer}
                className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-semibold"
              >
                <X className="h-3.5 w-3.5" />
                Close
              </button>
            </div>
          )}

          <div className="flex flex-col gap-2 md:flex-row">
            <input
              type="text"
              inputMode="url"
              autoComplete="url"
              placeholder="https://www.target.com/p/… or Amazon / Walmart product link"
              className="w-full flex-1 rounded-xl border border-border px-3 py-2"
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                setDraft((prev) => ({ ...prev, sourceUrl: e.target.value }));
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  void fetchFromUrl();
                }
              }}
            />
            <button
              type="button"
              disabled={fetching}
              onClick={() => void fetchFromUrl()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-pine px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {fetching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Link2 className="h-4 w-4" />}
              {fetching ? "Reading URL…" : "Fill from URL"}
            </button>
          </div>

          {warnings.length > 0 ? (
            <ul className="space-y-1 rounded-xl bg-gold-soft/40 px-3 py-2 text-sm text-pine-deep">
              {warnings.map((warning) => (
                <li key={warning}>• {warning}</li>
              ))}
            </ul>
          ) : null}

          <form
            noValidate
            onSubmit={(e) => void saveProduct(e)}
            className="grid gap-3 md:grid-cols-2"
          >
            <p className="text-xs text-muted md:col-span-2">
              Source URL used when saving:{" "}
              <span className="font-medium text-pine-deep break-all">
                {draft.sourceUrl || "—"}
              </span>
            </p>

            <label className="text-sm font-semibold md:col-span-2">
              Name
              <input
                className="mt-1 w-full rounded-xl border border-border px-3 py-2 font-normal"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              />
            </label>

            <label className="text-sm font-semibold">
              Category
              <select
                className="mt-1 w-full rounded-xl border border-border px-3 py-2 font-normal"
                value={draft.category}
                onChange={(e) =>
                  setDraft({ ...draft, category: e.target.value as Category })
                }
              >
                {CategorySchema.options.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm font-semibold">
              Brand
              <input
                className="mt-1 w-full rounded-xl border border-border px-3 py-2 font-normal"
                value={draft.brand}
                onChange={(e) => setDraft({ ...draft, brand: e.target.value })}
              />
            </label>

            <label className="text-sm font-semibold">
              Price
              <input
                type="number"
                min={0}
                step="0.01"
                className="mt-1 w-full rounded-xl border border-border px-3 py-2 font-normal"
                value={draft.originalPrice}
                onChange={(e) => setDraft({ ...draft, originalPrice: e.target.value })}
              />
            </label>

            <label className="text-sm font-semibold">
              Size
              {draft.category === "Shoes"
                ? " (shoes)"
                : needsSize(draft.category)
                  ? " (clothing)"
                  : ""}
              <input
                className="mt-1 w-full rounded-xl border border-border px-3 py-2 font-normal"
                value={draft.preferredSize}
                onChange={(e) => setDraft({ ...draft, preferredSize: e.target.value })}
                placeholder={
                  draft.category === "Shoes"
                    ? "e.g. 1K, 13C, 2Y"
                    : needsSize(draft.category)
                      ? "e.g. 7/8, S, M"
                      : "Optional"
                }
              />
            </label>

            <label className="text-sm font-semibold">
              Color
              <input
                className="mt-1 w-full rounded-xl border border-border px-3 py-2 font-normal"
                value={draft.preferredColor}
                onChange={(e) => setDraft({ ...draft, preferredColor: e.target.value })}
                placeholder="e.g. Chestnut"
              />
            </label>

            <label className="text-sm font-semibold md:col-span-2">
              Image URL
              <input
                className="mt-1 w-full rounded-xl border border-border px-3 py-2 font-normal"
                value={draft.imageUrl}
                onChange={(e) => setDraft({ ...draft, imageUrl: e.target.value })}
                placeholder="Auto-filled when found, or paste an image link"
              />
            </label>

            <label className="text-sm font-semibold md:col-span-2">
              Description
              <textarea
                rows={3}
                className="mt-1 w-full rounded-xl border border-border px-3 py-2 font-normal"
                value={draft.description}
                onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              />
            </label>

            {draft.imageUrl ? (
              <div className="md:col-span-2">
                <p className="mb-2 text-sm font-semibold">Image preview</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={draft.imageUrl}
                  alt=""
                  className="h-40 w-40 rounded-xl border border-border object-contain bg-ivory p-2"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
            ) : null}

            {error ? (
              <p className="rounded-xl bg-danger/10 px-3 py-2 text-sm text-danger md:col-span-2">
                {error}
              </p>
            ) : null}
            {notice ? (
              <p className="rounded-xl bg-ok/15 px-3 py-2 text-sm font-semibold text-ok md:col-span-2">
                {notice}
              </p>
            ) : null}

            <div className="flex flex-wrap gap-2 md:col-span-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cranberry px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
              >
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {saving
                  ? "Saving…"
                  : isEditing
                    ? "Save changes"
                    : "Add to wishlist"}
              </button>
              <button
                type="button"
                onClick={closeComposer}
                className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-pine-deep"
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      ) : null}

      {mode !== "search" ? (
      <ul className="space-y-3">
        {products.map((product) => (
          <li
            key={product.id}
            className={`flex flex-wrap items-center gap-4 rounded-2xl border bg-white p-4 ${
              editingId === product.id ? "border-pine" : "border-border"
            }`}
          >
            <div className="relative h-16 w-16 overflow-hidden rounded-xl bg-ivory">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.imageUrl || "/images/decorations/profile-placeholder.svg"}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-display text-lg">{product.name}</p>
              <p className="text-sm text-muted">
                {product.category} · {formatUsd(product.originalPrice)}
                {preferredColors[product.id]
                  ? ` · Color ${preferredColors[product.id]}`
                  : ""}
                {preferredSizes[product.id] ? ` · Size ${preferredSizes[product.id]}` : ""}
                {product.isDemo ? " · Demo" : ""}
              </p>
              {product.sourceUrl ? (
                <a
                  href={product.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-pine-deep underline"
                >
                  Source link
                </a>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-pine-deep"
                onClick={() => startEdit(product)}
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                className="rounded-full border border-danger/30 px-3 py-1.5 text-xs font-semibold text-danger"
                onClick={() => void remove(product.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      ) : null}
    </div>
  );
}
