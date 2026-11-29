"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
type ListOption = {
  wishlist: { id: string; slug: string; title: string };
  profile: { displayName: string } | null;
};

export function ActiveWishlistSwitcher({
  className = "",
  showPublicLink = true,
}: {
  className?: string;
  showPublicLink?: boolean;
}) {
  const router = useRouter();
  const [lists, setLists] = useState<ListOption[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/wishlists");
    if (!res.ok) return;
    const json = (await res.json()) as {
      wishlist?: { id: string; slug: string };
      lists?: ListOption[];
    };
    setLists(json.lists ?? []);
    setActiveId(json.wishlist?.id ?? "");
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function select(wishlistId: string) {
    if (!wishlistId || wishlistId === activeId || busy) return;
    setBusy(true);
    try {
      const res = await fetch("/api/admin/wishlists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "select", wishlistId }),
      });
      if (!res.ok) return;
      setActiveId(wishlistId);
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  const active = lists.find((entry) => entry.wishlist.id === activeId);
  const publicHref = active ? `/w/${active.wishlist.slug}` : "/";

  if (lists.length === 0) return null;

  return (
    <div className={`space-y-2 ${className}`}>
      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
        Active list
        <select
          className="mt-1 w-full rounded-xl border border-border bg-white px-3 py-2 text-sm font-semibold text-pine-deep"
          value={activeId}
          disabled={busy}
          onChange={(e) => void select(e.target.value)}
        >
          {lists.map((entry) => (
            <option key={entry.wishlist.id} value={entry.wishlist.id}>
              {entry.profile?.displayName ?? entry.wishlist.title}
            </option>
          ))}
        </select>
      </label>
      {showPublicLink && active ? (
        <a
          href={publicHref}
          target="_blank"
          rel="noreferrer"
          className="block text-xs font-semibold text-pine underline-offset-2 hover:underline"
        >
          Open /w/{active.wishlist.slug}
        </a>
      ) : null}
    </div>
  );
}
