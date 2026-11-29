"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Upload } from "lucide-react";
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
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setWishlist(initial.wishlist);
    if (initial.profile) setProfile(initial.profile);
  }, [initial.wishlist, initial.profile]);

  async function uploadProfileImage(file: File) {
    setUploading(true);
    setError(null);
    setNotice(null);
    try {
      const form = new FormData();
      form.set("file", file);
      form.set("kind", "profile");
      form.set(
        "profileKey",
        slugifyPersonName(profile.displayName || wishlist.slug || "profile"),
      );
      const res = await fetch("/api/images/upload", {
        method: "POST",
        body: form,
      });
      const json = (await res.json()) as { imageUrl?: string; error?: string };
      if (!res.ok || !json.imageUrl) {
        throw new Error(json.error || "Upload failed");
      }
      setProfile((prev) => ({ ...prev, profileImageUrl: json.imageUrl! }));
      setNotice("Photo uploaded — click Save settings to publish it.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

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
        <div className="space-y-3">
          <p className="text-sm font-semibold">Profile photo</p>
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative h-20 w-20 overflow-hidden rounded-full border border-border bg-ivory">
              <Image
                src={profile.profileImageUrl || "/images/decorations/profile-placeholder.svg"}
                alt=""
                fill
                className="object-cover"
                sizes="80px"
                unoptimized
              />
            </div>
            <div className="space-y-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void uploadProfileImage(file);
                }}
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-ivory px-4 py-2 text-sm font-semibold text-pine-deep disabled:opacity-60"
              >
                <Upload className="h-4 w-4" aria-hidden />
                {uploading ? "Uploading…" : "Upload from PC"}
              </button>
              <p className="text-xs font-normal text-muted">JPEG, PNG, or WebP · under 3 MB</p>
            </div>
          </div>
          <label className="block text-sm font-semibold">
            Or paste image URL
            <input
              className="mt-1 w-full rounded-xl border border-border px-3 py-2"
              value={profile.profileImageUrl ?? ""}
              onChange={(e) =>
                setProfile({ ...profile, profileImageUrl: e.target.value || null })
              }
              placeholder="/images/profiles/… or https://…"
            />
          </label>
        </div>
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
