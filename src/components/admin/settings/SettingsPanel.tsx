"use client";

import { useEffect, useState } from "react";
import type { ProfileRecord, WishlistRecord } from "@/lib/schemas/collections";
import { ActiveWishlistSwitcher } from "@/components/admin/shell/ActiveWishlistSwitcher";
import { slugifyPersonName } from "@/lib/url/slugify";

type SettingsPayload = {
  budget: {
    remainingUsd: number;
    monthlyBudgetUsd: number;
    spentUsd: number;
    monthKey: string;
    unlimited: boolean;
  };
  openaiConfigured: boolean;
  model: string;
  recommendationRunsCached: number;
  wishlist: WishlistRecord;
  profile: ProfileRecord | null;
  lists?: unknown[];
};

export function SettingsPanel({ initial }: { initial: SettingsPayload }) {
  const [profile, setProfile] = useState(
    initial.profile ?? {
      id: "",
      displayName: "",
      welcomeMessage: "",
      profileImageUrl: null,
      ageNote: null,
      ageYears: null,
      genderPreference: "unspecified" as const,
      createdAt: "",
      updatedAt: "",
    },
  );
  const [wishlist, setWishlist] = useState(initial.wishlist);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setWishlist(initial.wishlist);
    if (initial.profile) setProfile(initial.profile);
  }, [initial.wishlist, initial.profile]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        wishlistId: wishlist.id,
        profile: {
          displayName: profile.displayName,
          welcomeMessage: profile.welcomeMessage,
          profileImageUrl: profile.profileImageUrl,
          ageNote: profile.ageNote,
          ageYears: profile.ageYears,
          genderPreference: profile.genderPreference,
        },
        wishlist: {
          title: wishlist.title,
          subtitle: wishlist.subtitle,
          shareTitle: wishlist.shareTitle,
          showDemoBadge: wishlist.showDemoBadge,
          slug: wishlist.slug,
        },
      }),
    });
    const json = (await res.json()) as { error?: string };
    if (!res.ok) {
      setError(json.error || "Save failed");
      return;
    }
    setNotice("Settings saved and public snapshot published");
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl text-pine-deep">Settings</h2>
        <p className="mt-1 text-muted">
          Local AI budget and the active person&apos;s profile / list.
        </p>
      </div>

      <ActiveWishlistSwitcher />

      <section className="grid gap-4 rounded-2xl border border-border bg-white p-5 sm:grid-cols-3">
        <div>
          <p className="text-sm text-muted">OpenAI</p>
          <p className="font-semibold">
            {initial.openaiConfigured ? "Configured" : "Missing API key"}
          </p>
          <p className="text-xs text-muted">{initial.model}</p>
        </div>
        <div>
          <p className="text-sm text-muted">Monthly budget</p>
          <p className="font-semibold">
            {initial.budget.unlimited
              ? `Unlimited · $${initial.budget.spentUsd.toFixed(4)} used`
              : `$${initial.budget.remainingUsd.toFixed(4)} left of $${initial.budget.monthlyBudgetUsd.toFixed(2)}`}
          </p>
        </div>
        <div>
          <p className="text-sm text-muted">Cached discovery runs</p>
          <p className="font-semibold">{initial.recommendationRunsCached}</p>
        </div>
      </section>

      <form onSubmit={(e) => void save(e)} className="space-y-4 rounded-2xl border border-border bg-white p-5">
        <h3 className="font-display text-xl">Profile &amp; wishlist</h3>
        <label className="block text-sm font-semibold">
          Display name
          <input
            className="mt-1 w-full rounded-xl border border-border px-3 py-2"
            value={profile.displayName}
            onChange={(e) => setProfile({ ...profile, displayName: e.target.value })}
          />
        </label>
        <label className="block text-sm font-semibold">
          Welcome message
          <textarea
            className="mt-1 min-h-24 w-full rounded-xl border border-border px-3 py-2"
            value={profile.welcomeMessage}
            onChange={(e) => setProfile({ ...profile, welcomeMessage: e.target.value })}
          />
        </label>
        <label className="block text-sm font-semibold">
          Profile image URL
          <input
            className="mt-1 w-full rounded-xl border border-border px-3 py-2"
            value={profile.profileImageUrl ?? ""}
            onChange={(e) =>
              setProfile({ ...profile, profileImageUrl: e.target.value || null })
            }
          />
        </label>
        <label className="block text-sm font-semibold">
          Wishlist title
          <input
            className="mt-1 w-full rounded-xl border border-border px-3 py-2"
            value={wishlist.title}
            onChange={(e) => setWishlist({ ...wishlist, title: e.target.value })}
          />
        </label>
        <label className="block text-sm font-semibold">
          Public URL slug
          <input
            className="mt-1 w-full rounded-xl border border-border px-3 py-2"
            value={wishlist.slug}
            onChange={(e) =>
              setWishlist({ ...wishlist, slug: slugifyPersonName(e.target.value) })
            }
          />
          <span className="mt-1 block text-xs font-normal text-muted">
            Guests open this at /w/{wishlist.slug || "…"}
          </span>
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input
            type="checkbox"
            checked={wishlist.showDemoBadge}
            onChange={(e) =>
              setWishlist({ ...wishlist, showDemoBadge: e.target.checked })
            }
          />
          Show demo badges on public page
        </label>
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        {notice ? <p className="text-sm font-semibold text-ok">{notice}</p> : null}
        <button
          type="submit"
          className="rounded-full bg-pine px-5 py-2.5 text-sm font-semibold text-white"
        >
          Save settings
        </button>
      </form>
    </div>
  );
}
