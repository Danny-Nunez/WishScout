"use client";

import { useEffect, useRef, useState, type DragEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  Check,
  GripVertical,
  Loader2,
  Plus,
  Star,
  Trash2,
  X,
} from "lucide-react";
import type { WishlistItemView, WishlistWithProfile } from "@/lib/services/wishlist";
import { formatUsd, computeLowestPrice } from "@/lib/pricing/calculate";
import type { Product } from "@/lib/schemas/wishlist";
import { slugifyPersonName } from "@/lib/url/slugify";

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
  wishlistId,
  slug,
  lists: initialLists,
}: {
  initialItems: WishlistItemView[];
  title: string;
  wishlistId: string;
  slug: string;
  lists: WishlistWithProfile[];
}) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [releasingId, setReleasingId] = useState<string | null>(null);
  const [toppingId, setToppingId] = useState<string | null>(null);
  const [movingId, setMovingId] = useState<string | null>(null);
  const [movingDir, setMovingDir] = useState<-1 | 1 | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [dragEnabled, setDragEnabled] = useState(false);
  const dragIdRef = useRef<string | null>(null);
  const [toast, setToast] = useState<{ message: string; tone: "ok" | "danger" } | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [creating, setCreating] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [welcomeMessage, setWelcomeMessage] = useState("");
  const [ageYears, setAgeYears] = useState("");
  const [personSlug, setPersonSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);

  useEffect(() => {
    setItems(initialItems);
  }, [initialItems, wishlistId]);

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
      body: JSON.stringify({ ...(body as object), wishlistId }),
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

  async function toggleTop(view: WishlistItemView) {
    if (toppingId) return;
    const nextTop = !view.item.isTopWish;
    const previous = items;
    setToppingId(view.item.id);
    setNotice(null);

    const patched = items.map((row) =>
      row.item.id === view.item.id
        ? {
            ...row,
            item: {
              ...row.item,
              isTopWish: nextTop,
              priority: nextTop
                ? ("top" as const)
                : row.item.priority === "top"
                  ? ("medium" as const)
                  : row.item.priority,
            },
          }
        : row,
    );
    // Keep top wishes grouped at the front so the mark is obvious in the list.
    const nextItems = [
      ...patched.filter((row) => row.item.isTopWish),
      ...patched.filter((row) => !row.item.isTopWish),
    ];
    setItems(nextItems);

    try {
      await api({
        action: "update",
        itemId: view.item.id,
        patch: {
          isTopWish: nextTop,
          priority: nextTop
            ? "top"
            : view.item.priority === "top"
              ? "medium"
              : view.item.priority,
        },
      });
      const orderChanged =
        nextItems.map((row) => row.item.id).join() !==
        previous.map((row) => row.item.id).join();
      if (orderChanged) {
        await api({
          action: "reorder",
          orderedItemIds: nextItems.map((row) => row.item.id),
        });
      }
      setNotice(nextTop ? "Marked as top wish" : "Removed top wish");
    } catch (err) {
      setItems(previous);
      const message = err instanceof Error ? err.message : "Could not update top wish";
      setError(message);
      setToast({ message, tone: "danger" });
    } finally {
      setToppingId(null);
    }
  }

  async function saveOrder(ordered: WishlistItemView[], itemId: string, dir: -1 | 1 | null = null) {
    const previous = items;
    setItems(ordered);
    setMovingId(itemId);
    setMovingDir(dir);
    setNotice(null);
    try {
      await api({
        action: "reorder",
        orderedItemIds: ordered.map((v) => v.item.id),
      });
      setNotice("Order saved and published");
    } catch (err) {
      setItems(previous);
      setError(err instanceof Error ? err.message : "Reorder failed");
    } finally {
      setMovingId(null);
      setMovingDir(null);
    }
  }

  async function move(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= items.length || movingId) return;
    const itemId = items[index]?.item.id;
    if (!itemId) return;
    const ordered = [...items];
    [ordered[index], ordered[target]] = [ordered[target], ordered[index]];
    await saveOrder(ordered, itemId, dir);
  }

  function onDragStart(event: DragEvent<HTMLLIElement>, itemId: string) {
    if (movingId) {
      event.preventDefault();
      return;
    }
    dragIdRef.current = itemId;
    setDraggingId(itemId);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", itemId);
  }

  function onDragOver(event: DragEvent<HTMLLIElement>, itemId: string) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (dragOverId !== itemId) setDragOverId(itemId);
  }

  function onDragLeave(itemId: string) {
    if (dragOverId === itemId) setDragOverId(null);
  }

  async function onDrop(event: DragEvent<HTMLLIElement>, targetId: string) {
    event.preventDefault();
    const sourceId = dragIdRef.current || event.dataTransfer.getData("text/plain");
    setDraggingId(null);
    setDragOverId(null);
    dragIdRef.current = null;
    if (!sourceId || sourceId === targetId || movingId) return;

    const from = items.findIndex((v) => v.item.id === sourceId);
    const to = items.findIndex((v) => v.item.id === targetId);
    if (from < 0 || to < 0 || from === to) return;

    const ordered = [...items];
    const [moved] = ordered.splice(from, 1);
    ordered.splice(to, 0, moved);
    await saveOrder(ordered, sourceId, null);
  }

  function onDragEnd() {
    dragIdRef.current = null;
    setDraggingId(null);
    setDragOverId(null);
    setDragEnabled(false);
  }

  async function createPerson(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/wishlists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create",
          displayName,
          welcomeMessage: welcomeMessage || undefined,
          ageYears: ageYears ? Number(ageYears) : null,
          slug: personSlug || undefined,
        }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error || "Could not create person");
      setShowCreate(false);
      setDisplayName("");
      setWelcomeMessage("");
      setAgeYears("");
      setPersonSlug("");
      setSlugTouched(false);
      setNotice("Person created — editing their list now");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create person");
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl text-pine-deep">{title}</h2>
          <p className="mt-1 text-muted">
            {items.length} gifts · public at{" "}
            <a
              href={`/w/${slug}`}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-pine underline-offset-2 hover:underline"
            >
              /w/{slug}
            </a>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreate((open) => !open)}
          className="inline-flex items-center gap-2 rounded-full bg-pine px-4 py-2 text-sm font-semibold text-white"
        >
          <Plus className="h-4 w-4" />
          Add person
        </button>
      </div>

      {showCreate ? (
        <form
          onSubmit={(e) => void createPerson(e)}
          className="space-y-3 rounded-2xl border border-border bg-white p-5"
        >
          <h3 className="font-display text-xl text-pine-deep">New person &amp; list</h3>
          <p className="text-sm text-muted">
            Creates a profile and an empty public wishlist. You can add gifts afterward.
            {initialLists.length > 0 ? ` ${initialLists.length} list(s) exist already.` : ""}
          </p>
          <label className="block text-sm font-semibold">
            Name
            <input
              required
              className="mt-1 w-full rounded-xl border border-border px-3 py-2"
              value={displayName}
              onChange={(e) => {
                const next = e.target.value;
                setDisplayName(next);
                if (!slugTouched) setPersonSlug(slugifyPersonName(next));
              }}
            />
          </label>
          <label className="block text-sm font-semibold">
            URL slug
            <input
              className="mt-1 w-full rounded-xl border border-border px-3 py-2"
              value={personSlug}
              onChange={(e) => {
                setSlugTouched(true);
                setPersonSlug(slugifyPersonName(e.target.value));
              }}
              placeholder="e.g. alex-christmas"
            />
          </label>
          <label className="block text-sm font-semibold">
            Age (optional)
            <input
              type="number"
              min={1}
              className="mt-1 w-full rounded-xl border border-border px-3 py-2"
              value={ageYears}
              onChange={(e) => setAgeYears(e.target.value)}
            />
          </label>
          <label className="block text-sm font-semibold">
            Welcome message (optional)
            <textarea
              className="mt-1 min-h-20 w-full rounded-xl border border-border px-3 py-2"
              value={welcomeMessage}
              onChange={(e) => setWelcomeMessage(e.target.value)}
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={creating || !displayName.trim()}
              className="rounded-full bg-pine px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              {creating ? "Creating…" : "Create list"}
            </button>
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="rounded-full border border-border px-4 py-2 text-sm font-semibold"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : null}

      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {notice ? <p className="text-sm font-semibold text-ok">{notice}</p> : null}
      <p className="text-xs text-muted">Drag the grip handle to reorder, or use the arrows.</p>

      <ul className="space-y-3">
        {items.map((view, index) => {
          const product = asPublicProduct(view);
          const isDragging = draggingId === view.item.id;
          const isDragOver = dragOverId === view.item.id && draggingId !== view.item.id;
          return (
            <li
              key={view.item.id}
              draggable={dragEnabled && !movingId}
              onDragStart={(event) => onDragStart(event, view.item.id)}
              onDragOver={(event) => onDragOver(event, view.item.id)}
              onDragLeave={() => onDragLeave(view.item.id)}
              onDrop={(event) => void onDrop(event, view.item.id)}
              onDragEnd={onDragEnd}
              className={`flex flex-wrap items-center gap-3 rounded-2xl border bg-white p-4 transition sm:gap-4 ${
                isDragging
                  ? "border-pine opacity-60 shadow-md"
                  : isDragOver
                    ? "border-pine border-dashed bg-pine-soft/40"
                    : "border-border"
              } ${movingId === view.item.id ? "ring-2 ring-pine/30" : ""}`}
            >
              <button
                type="button"
                disabled={movingId !== null}
                title="Drag to reorder"
                aria-label={`Drag to reorder ${view.product.name}`}
                className="inline-flex h-10 w-8 shrink-0 cursor-grab items-center justify-center rounded-lg text-muted hover:bg-ivory active:cursor-grabbing disabled:cursor-wait disabled:opacity-50"
                onMouseDown={() => {
                  if (!movingId) setDragEnabled(true);
                }}
                onTouchStart={() => {
                  if (!movingId) setDragEnabled(true);
                }}
                onMouseUp={() => setDragEnabled(false)}
                onMouseLeave={() => {
                  if (!draggingId) setDragEnabled(false);
                }}
              >
                {movingId === view.item.id && movingDir === null ? (
                  <Loader2 className="h-4 w-4 animate-spin text-pine" aria-hidden />
                ) : (
                  <GripVertical className="h-5 w-5" aria-hidden />
                )}
              </button>
              <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-ivory">
                <Image
                  src={view.product.imageUrl || "/images/decorations/profile-placeholder.svg"}
                  alt=""
                  fill
                  className="object-cover"
                  draggable={false}
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-display text-lg text-pine-deep">{view.product.name}</p>
                  {view.item.isTopWish ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-cranberry px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                      <Star className="h-3 w-3 fill-current" aria-hidden />
                      Top
                    </span>
                  ) : null}
                </div>
                <p className="text-sm text-muted">
                  {view.product.category} · {formatUsd(computeLowestPrice(product))} ·{" "}
                  {view.item.priority}
                  {view.item.preferredSize ? ` · Size ${view.item.preferredSize}` : ""}
                  {view.item.reservedByName
                    ? ` · Reserved by ${view.item.reservedByName}`
                    : ""}
                </p>
                {(view.product.category === "Clothing" ||
                  view.product.category === "Shoes" ||
                  view.item.preferredSize) && (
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
                  disabled={toppingId !== null}
                  aria-busy={toppingId === view.item.id}
                  aria-pressed={view.item.isTopWish}
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold disabled:opacity-60 ${
                    view.item.isTopWish
                      ? "border border-cranberry bg-cranberry text-white"
                      : "border border-border text-pine-deep"
                  }`}
                  onClick={() => void toggleTop(view)}
                >
                  {toppingId === view.item.id ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
                  ) : (
                    <Star
                      className={`h-3.5 w-3.5 ${view.item.isTopWish ? "fill-current" : ""}`}
                      aria-hidden
                    />
                  )}
                  {view.item.isTopWish ? "Top wish" : "Mark top"}
                </button>
                <button
                  type="button"
                  disabled={movingId !== null || index === 0}
                  aria-busy={movingId === view.item.id && movingDir === -1}
                  aria-label="Move up"
                  className="inline-flex items-center justify-center rounded-full border border-border px-3 py-1.5 text-xs font-semibold disabled:opacity-50"
                  onClick={() => void move(index, -1)}
                >
                  {movingId === view.item.id && movingDir === -1 ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
                  ) : (
                    <ArrowUp className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  disabled={movingId !== null || index === items.length - 1}
                  aria-busy={movingId === view.item.id && movingDir === 1}
                  aria-label="Move down"
                  className="inline-flex items-center justify-center rounded-full border border-border px-3 py-1.5 text-xs font-semibold disabled:opacity-50"
                  onClick={() => void move(index, 1)}
                >
                  {movingId === view.item.id && movingDir === 1 ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
                  ) : (
                    <ArrowDown className="h-3.5 w-3.5" />
                  )}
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
