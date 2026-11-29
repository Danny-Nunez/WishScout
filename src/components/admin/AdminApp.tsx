"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  Check,
  ExternalLink,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Sparkles,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type {
  AiProductDraft,
  Category,
  Priority,
  Product,
  RetailerOffer,
  WishlistDocument,
} from "@/lib/schemas/wishlist";
import { CategorySchema, PrioritySchema } from "@/lib/schemas/wishlist";
import { computeLowestPrice, formatUsd, sortOffersByPrice } from "@/lib/pricing/calculate";
import { AI_LOADING_MESSAGES } from "@/lib/constants";

type BudgetSnapshot = {
  monthKey: string;
  monthlyBudgetUsd: number;
  spentUsd: number;
  reservedUsd: number;
  remainingUsd: number;
  recordCount: number;
};

type Props = {
  initialData: WishlistDocument;
};

const emptyManual = {
  name: "",
  description: "",
  category: "Toys" as Category,
  priority: "medium" as Priority,
  isTopWish: false,
  preferredColor: "",
  preferredSize: "",
  preferredVariation: "",
  brand: "",
  originalPrice: "",
  sourceUrl: "",
  imageUrl: "",
};

export function AdminApp({ initialData }: Props) {
  const [wishlist, setWishlist] = useState(initialData);
  const [budget, setBudget] = useState<BudgetSnapshot | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [manual, setManual] = useState(emptyManual);
  const [urlInput, setUrlInput] = useState("");
  const [textInput, setTextInput] = useState("");
  const [aiBusy, setAiBusy] = useState(false);
  const [aiMessageIndex, setAiMessageIndex] = useState(0);
  const [draft, setDraft] = useState<AiProductDraft | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [profileForm, setProfileForm] = useState(initialData.profile);

  const refreshBudget = useCallback(async () => {
    const res = await fetch("/api/budget");
    if (res.ok) setBudget((await res.json()) as BudgetSnapshot);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch("/api/budget");
        if (!res.ok || cancelled) return;
        const json = (await res.json()) as BudgetSnapshot;
        if (!cancelled) setBudget(json);
      } catch {
        // Budget panel stays empty until a later AI action refreshes it.
      }
    };
    const timer = window.setTimeout(() => {
      void load();
    }, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!aiBusy) return;
    const id = window.setInterval(() => {
      setAiMessageIndex((i) => (i + 1) % AI_LOADING_MESSAGES.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, [aiBusy]);

  function notice(message: string) {
    setSaveNotice(message);
    window.setTimeout(() => setSaveNotice(null), 3500);
  }

  async function api<T>(url: string, init?: RequestInit): Promise<T> {
    setError(null);
    const res = await fetch(url, init);
    const json = (await res.json()) as T & { error?: string; wishlist?: WishlistDocument };
    if (!res.ok) {
      throw new Error(json.error || `Request failed (${res.status})`);
    }
    if ("wishlist" in json && json.wishlist) {
      setWishlist(json.wishlist);
    }
    return json;
  }

  async function runAi(path: string, body: unknown) {
    setAiBusy(true);
    setAiMessageIndex(0);
    setDraft(null);
    try {
      const result = await api<{ draft: AiProductDraft }>(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      setDraft(result.draft);
      await refreshBudget();
    } catch (err) {
      setError(err instanceof Error ? err.message : "AI request failed");
      await refreshBudget();
    } finally {
      setAiBusy(false);
    }
  }

  async function saveDraft() {
    if (!draft?.name || !draft.category) {
      setError("Draft needs at least a name and category before saving.");
      return;
    }
    await api("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ draft }),
    });
    setDraft(null);
    notice("Product saved to wishlist.json");
  }

  async function saveManual(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: manual.name,
          description: manual.description,
          category: manual.category,
          priority: manual.priority,
          isTopWish: manual.isTopWish,
          preferredColor: manual.preferredColor || null,
          preferredSize: manual.preferredSize || null,
          preferredVariation: manual.preferredVariation || null,
          brand: manual.brand || null,
          originalPrice: manual.originalPrice ? Number(manual.originalPrice) : null,
          sourceUrl: manual.sourceUrl || null,
          imageUrl: manual.imageUrl || null,
        }),
      });
      setManual(emptyManual);
      notice("Product saved to wishlist.json");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    }
  }

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile: profileForm }),
      });
      notice("Profile saved to wishlist.json");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Profile save failed");
    }
  }

  async function patchProduct(id: string, patch: Record<string, unknown>) {
    await api(`/api/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    notice("Changes saved to wishlist.json");
  }

  async function deleteProduct(id: string) {
    if (!window.confirm("Delete this product?")) return;
    await api(`/api/products/${id}`, { method: "DELETE" });
    notice("Product deleted");
  }

  async function removeDemoProducts() {
    if (!window.confirm("Remove all demonstration products?")) return;
    await api("/api/products?mode=demo", { method: "DELETE" });
    notice("Demonstration products removed");
  }

  async function moveProduct(id: string, direction: -1 | 1) {
    const ordered = [...wishlist.products].sort((a, b) => a.displayOrder - b.displayOrder);
    const index = ordered.findIndex((p) => p.id === id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= ordered.length) return;
    const swapped = [...ordered];
    [swapped[index], swapped[target]] = [swapped[target], swapped[index]];
    await api("/api/products/reorder", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderedIds: swapped.map((p) => p.id) }),
    });
  }

  async function refreshProducts(ids: string[]) {
    if (!ids.length) {
      setError("Select one or more products to refresh.");
      return;
    }
    setAiBusy(true);
    try {
      await api("/api/ai/refresh-prices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productIds: ids }),
      });
      notice("Prices refreshed and saved");
      await refreshBudget();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Refresh failed");
      await refreshBudget();
    } finally {
      setAiBusy(false);
    }
  }

  async function refreshSelected() {
    const ids = selected.length ? selected : editingId ? [editingId] : [];
    await refreshProducts(ids);
  }

  async function onScreenshot(file: File | null) {
    if (!file) return;
    const buffer = await file.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    let binary = "";
    bytes.forEach((b) => {
      binary += String.fromCharCode(b);
    });
    const imageBase64 = btoa(binary);
    await runAi("/api/ai/extract-screenshot", {
      imageBase64,
      mimeType: file.type === "image/png" || file.type === "image/webp" ? file.type : "image/jpeg",
      hint: textInput || undefined,
    });
  }

  async function uploadImageForEdit(file: File | null) {
    if (!file || !editingId) return;
    const form = new FormData();
    form.set("file", file);
    form.set("productId", editingId);
    const res = await fetch("/api/images/upload", { method: "POST", body: form });
    const json = (await res.json()) as { imageUrl?: string; error?: string };
    if (!res.ok || !json.imageUrl) {
      setError(json.error || "Upload failed");
      return;
    }
    await patchProduct(editingId, { imageUrl: json.imageUrl });
  }

  const sortedProducts = [...wishlist.products].sort((a, b) => a.displayOrder - b.displayOrder);
  const budgetPct = budget
    ? Math.min(100, Math.round(((budget.spentUsd + budget.reservedUsd) / budget.monthlyBudgetUsd) * 100))
    : 0;

  return (
    <div className="min-h-screen bg-snow text-ink">
      <header className="sticky top-0 z-20 border-b border-border bg-snow/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-pine">Local admin</p>
            <h1 className="font-display text-2xl text-pine-deep">WishScouts · Juliet&apos;s list</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold"
            >
              Preview public
              <ExternalLink className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => void refreshSelected()}
              className="inline-flex items-center gap-2 rounded-full bg-pine px-4 py-2 text-sm font-semibold text-white"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh prices
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[320px_1fr] sm:px-6">
        <aside className="space-y-4">
          <section className="rounded-2xl border border-border bg-white p-4 shadow-sm">
            <h2 className="font-display text-lg">AI budget</h2>
            {budget ? (
              <>
                <p className="mt-2 text-sm text-muted">
                  {budget.monthKey}: ${budget.spentUsd.toFixed(4)} spent · $
                  {budget.reservedUsd.toFixed(4)} reserved
                </p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-pine-soft">
                  <div className="h-full bg-cranberry" style={{ width: `${budgetPct}%` }} />
                </div>
                <p className="mt-2 text-sm font-semibold text-pine-deep">
                  ${budget.remainingUsd.toFixed(4)} remaining of ${budget.monthlyBudgetUsd.toFixed(2)}
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm text-muted">Loading budget…</p>
            )}
          </section>

          <section className="rounded-2xl border border-border bg-white p-4 shadow-sm">
            <h2 className="font-display text-lg">Profile</h2>
            <form className="mt-3 space-y-3" onSubmit={(e) => void saveProfile(e)}>
              <Field label="Name">
                <input
                  className="admin-input"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                />
              </Field>
              <Field label="Welcome message">
                <textarea
                  className="admin-input min-h-24"
                  value={profileForm.welcomeMessage}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, welcomeMessage: e.target.value })
                  }
                />
              </Field>
              <Field label="Profile image URL (optional)">
                <input
                  className="admin-input"
                  placeholder="/images/... or https://..."
                  value={profileForm.profileImageUrl ?? ""}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      profileImageUrl: e.target.value || null,
                    })
                  }
                />
              </Field>
              <button type="submit" className="admin-primary w-full">
                <Save className="h-4 w-4" />
                Save profile
              </button>
            </form>
          </section>

          <section className="rounded-2xl border border-border bg-white p-4 shadow-sm">
            <h2 className="font-display text-lg">Danger zone</h2>
            <button
              type="button"
              onClick={() => void removeDemoProducts()}
              className="mt-3 w-full rounded-xl border border-danger/30 px-3 py-2 text-sm font-semibold text-danger"
            >
              Remove all demonstration products
            </button>
          </section>
        </aside>

        <div className="space-y-6">
          {saveNotice ? (
            <div className="flex items-center gap-2 rounded-xl border border-ok/30 bg-pine-soft px-4 py-3 text-sm font-semibold text-ok">
              <Check className="h-4 w-4" />
              {saveNotice}
            </div>
          ) : null}
          {error ? (
            <div className="rounded-xl border border-danger/30 bg-red-50 px-4 py-3 text-sm text-danger">
              {error}
            </div>
          ) : null}

          <section className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-gold" />
              <h2 className="font-display text-xl">AI-assisted product import</h2>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Paste product URL</label>
                <input
                  className="admin-input"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://..."
                />
                <button
                  type="button"
                  disabled={aiBusy || !urlInput}
                  onClick={() => void runAi("/api/ai/extract-url", { url: urlInput })}
                  className="admin-primary"
                >
                  Extract from URL
                </button>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Describe a product</label>
                <textarea
                  className="admin-input min-h-20"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Juliet wants a cozy LEGO botanical set…"
                />
                <button
                  type="button"
                  disabled={aiBusy || textInput.trim().length < 3}
                  onClick={() => void runAi("/api/ai/extract-text", { description: textInput })}
                  className="admin-primary"
                >
                  Find from description
                </button>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Upload screenshot</label>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-border px-3 py-8 text-sm font-semibold text-muted hover:border-pine">
                  <Upload className="h-4 w-4" />
                  Choose image
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={(e) => void onScreenshot(e.target.files?.[0] ?? null)}
                  />
                </label>
              </div>
            </div>

            {aiBusy ? (
              <div className="mt-4 flex items-center gap-3 rounded-xl bg-ivory px-4 py-3 text-sm text-pine-deep">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span className="animate-pulse-soft">{AI_LOADING_MESSAGES[aiMessageIndex]}</span>
              </div>
            ) : null}

            {draft ? (
              <DraftReview
                draft={draft}
                onChange={setDraft}
                onCancel={() => setDraft(null)}
                onSave={() => void saveDraft()}
              />
            ) : null}
          </section>

          <section className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-display text-xl">Add product manually</h2>
            <form className="mt-4 grid gap-3 md:grid-cols-2" onSubmit={(e) => void saveManual(e)}>
              <Field label="Name">
                <input
                  required
                  className="admin-input"
                  value={manual.name}
                  onChange={(e) => setManual({ ...manual, name: e.target.value })}
                />
              </Field>
              <Field label="Category">
                <select
                  className="admin-input"
                  value={manual.category}
                  onChange={(e) =>
                    setManual({ ...manual, category: e.target.value as Category })
                  }
                >
                  {CategorySchema.options.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Description" className="md:col-span-2">
                <textarea
                  className="admin-input min-h-20"
                  value={manual.description}
                  onChange={(e) => setManual({ ...manual, description: e.target.value })}
                />
              </Field>
              <Field label="Brand">
                <input
                  className="admin-input"
                  value={manual.brand}
                  onChange={(e) => setManual({ ...manual, brand: e.target.value })}
                />
              </Field>
              <Field label="Original price">
                <input
                  className="admin-input"
                  type="number"
                  min="0"
                  step="0.01"
                  value={manual.originalPrice}
                  onChange={(e) => setManual({ ...manual, originalPrice: e.target.value })}
                />
              </Field>
              <Field label="Preferred color">
                <input
                  className="admin-input"
                  value={manual.preferredColor}
                  onChange={(e) => setManual({ ...manual, preferredColor: e.target.value })}
                />
              </Field>
              <Field label="Preferred size">
                <input
                  className="admin-input"
                  value={manual.preferredSize}
                  onChange={(e) => setManual({ ...manual, preferredSize: e.target.value })}
                />
              </Field>
              <Field label="Source URL">
                <input
                  className="admin-input"
                  value={manual.sourceUrl}
                  onChange={(e) => setManual({ ...manual, sourceUrl: e.target.value })}
                />
              </Field>
              <Field label="Image URL">
                <input
                  className="admin-input"
                  value={manual.imageUrl}
                  onChange={(e) => setManual({ ...manual, imageUrl: e.target.value })}
                />
              </Field>
              <div className="flex items-center gap-4 md:col-span-2">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={manual.isTopWish}
                    onChange={(e) => setManual({ ...manual, isTopWish: e.target.checked })}
                  />
                  Top wish
                </label>
                <select
                  className="admin-input max-w-40"
                  value={manual.priority}
                  onChange={(e) =>
                    setManual({ ...manual, priority: e.target.value as Priority })
                  }
                >
                  {PrioritySchema.options.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
                <button type="submit" className="admin-primary ml-auto">
                  <Plus className="h-4 w-4" />
                  Add product
                </button>
              </div>
            </form>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl">Products ({sortedProducts.length})</h2>
              <p className="text-sm text-muted">Select products to refresh prices in bulk</p>
            </div>
            {sortedProducts.map((product) => (
              <ProductAdminCard
                key={product.id}
                product={product}
                selected={selected.includes(product.id)}
                editing={editingId === product.id}
                onSelect={(checked) =>
                  setSelected((prev) =>
                    checked ? [...prev, product.id] : prev.filter((id) => id !== product.id),
                  )
                }
                onEdit={() => setEditingId(editingId === product.id ? null : product.id)}
                onDelete={() => void deleteProduct(product.id)}
                onMove={(dir) => void moveProduct(product.id, dir)}
                onToggleTop={() =>
                  void patchProduct(product.id, {
                    isTopWish: !product.isTopWish,
                    priority: !product.isTopWish ? "top" : product.priority,
                  })
                }
                onSave={(patch) => void patchProduct(product.id, patch)}
                onUpload={(file) => void uploadImageForEdit(file)}
                onRefreshOne={() => void refreshProducts([product.id])}
                onRemoveOffer={(offerId) =>
                  void patchProduct(product.id, {
                    offers: product.offers.filter((o) => o.id !== offerId),
                  })
                }
              />
            ))}
          </section>
        </div>
      </div>

      <style jsx global>{`
        .admin-input {
          width: 100%;
          border: 1px solid var(--border);
          border-radius: 0.75rem;
          padding: 0.65rem 0.8rem;
          background: white;
        }
        .admin-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          border-radius: 999px;
          background: var(--pine);
          color: white;
          font-weight: 600;
          font-size: 0.875rem;
          padding: 0.55rem 1rem;
        }
        .admin-primary:disabled {
          opacity: 0.5;
        }
      `}</style>
    </div>
  );
}

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block space-y-1 text-sm ${className}`}>
      <span className="font-semibold">{label}</span>
      {children}
    </label>
  );
}

function DraftReview({
  draft,
  onChange,
  onCancel,
  onSave,
}: {
  draft: AiProductDraft;
  onChange: (draft: AiProductDraft) => void;
  onCancel: () => void;
  onSave: () => void;
}) {
  return (
    <div className="mt-5 rounded-2xl border border-gold bg-ivory p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="font-display text-lg">Review AI draft</h3>
        <button type="button" onClick={onCancel} aria-label="Dismiss draft">
          <X className="h-5 w-5" />
        </button>
      </div>
      {draft.warnings?.length ? (
        <ul className="mb-3 list-disc space-y-1 pl-5 text-sm text-muted">
          {draft.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}
      {draft.variantMismatchRisk ? (
        <p className="mb-3 rounded-lg bg-gold-soft px-3 py-2 text-sm text-pine-deep">
          Possible variant mismatch — confirm color, size, or generation before saving.
        </p>
      ) : null}
      <div className="grid gap-3 md:grid-cols-2">
        <Field label="Name">
          <input
            className="admin-input"
            value={draft.name ?? ""}
            onChange={(e) => onChange({ ...draft, name: e.target.value })}
          />
        </Field>
        <Field label="Category">
          <select
            className="admin-input"
            value={draft.category ?? ""}
            onChange={(e) =>
              onChange({
                ...draft,
                category: (e.target.value || null) as Category | null,
              })
            }
          >
            <option value="">Select…</option>
            {CategorySchema.options.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Description" className="md:col-span-2">
          <textarea
            className="admin-input min-h-20"
            value={draft.description ?? ""}
            onChange={(e) => onChange({ ...draft, description: e.target.value })}
          />
        </Field>
        <Field label="Brand">
          <input
            className="admin-input"
            value={draft.brand ?? ""}
            onChange={(e) => onChange({ ...draft, brand: e.target.value })}
          />
        </Field>
        <Field label="Original price">
          <input
            className="admin-input"
            type="number"
            value={draft.originalPrice ?? ""}
            onChange={(e) =>
              onChange({
                ...draft,
                originalPrice: e.target.value === "" ? null : Number(e.target.value),
              })
            }
          />
        </Field>
      </div>
      <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border text-xs uppercase text-muted">
              <th className="px-3 py-2">Retailer</th>
              <th className="px-3 py-2">Price</th>
              <th className="px-3 py-2">URL</th>
            </tr>
          </thead>
          <tbody>
            {draft.offers.map((offer, index) => (
              <tr key={`${offer.retailer}-${index}`} className="border-b border-border/60">
                <td className="px-3 py-2">{offer.retailer}</td>
                <td className="px-3 py-2">{formatUsd(offer.price)}</td>
                <td className="px-3 py-2">
                  {offer.url ? (
                    <a href={offer.url} target="_blank" rel="noopener noreferrer" className="text-cranberry">
                      Open
                    </a>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="rounded-full border border-border px-4 py-2 text-sm font-semibold">
          Discard
        </button>
        <button type="button" onClick={onSave} className="admin-primary">
          <Save className="h-4 w-4" />
          Approve & save
        </button>
      </div>
    </div>
  );
}

function ProductEditForm({
  product,
  onSave,
  onUpload,
  onRemoveOffer,
}: {
  product: Product;
  onSave: (patch: Record<string, unknown>) => void;
  onUpload: (file: File | null) => void;
  onRemoveOffer: (offerId: string) => void;
}) {
  const [form, setForm] = useState({
    name: product.name,
    description: product.description,
    category: product.category,
    priority: product.priority,
    preferredColor: product.preferredColor ?? "",
    preferredSize: product.preferredSize ?? "",
    preferredVariation: product.preferredVariation ?? "",
    originalPrice: product.originalPrice?.toString() ?? "",
  });

  return (
    <div className="mt-4 grid gap-3 border-t border-border pt-4 md:grid-cols-2">
      <Field label="Name">
        <input
          className="admin-input"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </Field>
      <Field label="Category">
        <select
          className="admin-input"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value as Category })}
        >
          {CategorySchema.options.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Description" className="md:col-span-2">
        <textarea
          className="admin-input min-h-20"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </Field>
      <Field label="Color">
        <input
          className="admin-input"
          value={form.preferredColor}
          onChange={(e) => setForm({ ...form, preferredColor: e.target.value })}
        />
      </Field>
      <Field label="Size">
        <input
          className="admin-input"
          value={form.preferredSize}
          onChange={(e) => setForm({ ...form, preferredSize: e.target.value })}
        />
      </Field>
      <Field label="Priority">
        <select
          className="admin-input"
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value as Priority })}
        >
          {PrioritySchema.options.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Original price">
        <input
          className="admin-input"
          type="number"
          value={form.originalPrice}
          onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
        />
      </Field>
      <div className="md:col-span-2">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold">
          <Upload className="h-4 w-4" />
          Upload product image
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(e) => onUpload(e.target.files?.[0] ?? null)}
          />
        </label>
      </div>
      <div className="md:col-span-2">
        <h4 className="mb-2 text-sm font-semibold">Retailer offers</h4>
        <ul className="space-y-2">
          {sortOffersByPrice(product.offers).map((offer: RetailerOffer) => (
            <li
              key={offer.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-ivory px-3 py-2 text-sm"
            >
              <span>
                {offer.retailer} · {formatUsd(offer.price)}
                {offer.shipping != null ? ` + ${formatUsd(offer.shipping)} ship` : ""}
              </span>
              <span className="flex items-center gap-2">
                <a href={offer.url} target="_blank" rel="noopener noreferrer" className="text-cranberry">
                  Open
                </a>
                <button type="button" className="text-danger" onClick={() => onRemoveOffer(offer.id)}>
                  Remove
                </button>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        className="admin-primary md:col-span-2"
        onClick={() =>
          onSave({
            name: form.name,
            description: form.description,
            category: form.category,
            priority: form.priority,
            preferredColor: form.preferredColor || null,
            preferredSize: form.preferredSize || null,
            preferredVariation: form.preferredVariation || null,
            originalPrice: form.originalPrice ? Number(form.originalPrice) : null,
          })
        }
      >
        <Save className="h-4 w-4" />
        Save product changes
      </button>
    </div>
  );
}

function ProductAdminCard({
  product,
  selected,
  editing,
  onSelect,
  onEdit,
  onDelete,
  onMove,
  onToggleTop,
  onSave,
  onUpload,
  onRefreshOne,
  onRemoveOffer,
}: {
  product: Product;
  selected: boolean;
  editing: boolean;
  onSelect: (checked: boolean) => void;
  onEdit: () => void;
  onDelete: () => void;
  onMove: (dir: -1 | 1) => void;
  onToggleTop: () => void;
  onSave: (patch: Record<string, unknown>) => void;
  onUpload: (file: File | null) => void;
  onRefreshOne: () => void;
  onRemoveOffer: (offerId: string) => void;
}) {
  return (
    <article className="rounded-2xl border border-border bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-start gap-4">
        <input
          type="checkbox"
          checked={selected}
          onChange={(e) => onSelect(e.target.checked)}
          aria-label={`Select ${product.name}`}
          className="mt-2"
        />
        <div className="relative h-24 w-24 overflow-hidden rounded-xl bg-ivory">
          <Image
            src={product.imageUrl || "/images/decorations/profile-placeholder.svg"}
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-xl text-pine-deep">{product.name}</h3>
            {product.isDemo ? (
              <span className="rounded-full bg-pine-soft px-2 py-0.5 text-xs font-semibold text-pine">
                Demo
              </span>
            ) : null}
            {product.isTopWish ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-cranberry px-2 py-0.5 text-xs font-semibold text-white">
                <Star className="h-3 w-3 fill-current" /> Top
              </span>
            ) : null}
          </div>
          <p className="mt-1 text-sm text-muted">
            {product.category} · lowest {formatUsd(computeLowestPrice(product))} ·{" "}
            {product.offers.length} offers
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className="admin-chip" onClick={onEdit}>
              <Pencil className="h-3.5 w-3.5" />
              {editing ? "Close" : "Edit"}
            </button>
            <button type="button" className="admin-chip" onClick={onToggleTop}>
              <Star className="h-3.5 w-3.5" />
              Top wish
            </button>
            <button type="button" className="admin-chip" onClick={onRefreshOne}>
              <RefreshCw className="h-3.5 w-3.5" />
              Refresh
            </button>
            <button type="button" className="admin-chip" onClick={() => onMove(-1)}>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
            <button type="button" className="admin-chip" onClick={() => onMove(1)}>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
            <button type="button" className="admin-chip text-danger" onClick={onDelete}>
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          </div>
        </div>
      </div>

      {editing ? (
        <ProductEditForm
          key={`${product.id}-${product.updatedAt}`}
          product={product}
          onSave={onSave}
          onUpload={onUpload}
          onRemoveOffer={onRemoveOffer}
        />
      ) : null}

      <style jsx>{`
        .admin-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          border: 1px solid var(--border);
          border-radius: 999px;
          padding: 0.35rem 0.7rem;
          font-size: 0.75rem;
          font-weight: 600;
          background: white;
        }
      `}</style>
    </article>
  );
}
