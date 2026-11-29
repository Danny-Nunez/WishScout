import Link from "next/link";
import { getBudgetSnapshot } from "@/lib/ai/budget";
import { getRepositories } from "@/lib/repositories";
import {
  listWishlistsWithProfiles,
  listWishlistViews,
  resolveActiveWishlist,
} from "@/lib/services/wishlist";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const wishlist = await resolveActiveWishlist();
  const profile = await getRepositories().profiles.getById(wishlist.profileId);
  const items = await listWishlistViews(wishlist.id);
  const budget = await getBudgetSnapshot();
  const runs = await getRepositories().recommendations.list();
  const lists = await listWishlistsWithProfiles();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl text-pine-deep">Dashboard</h2>
        <p className="mt-1 text-muted">
          Editing {profile?.displayName ?? "this"}&apos;s list
          {lists.length > 1 ? ` · ${lists.length} people total` : ""}.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-white p-5">
          <p className="text-sm text-muted">Wishlist gifts</p>
          <p className="mt-1 font-display text-3xl text-pine-deep">{items.length}</p>
        </div>
        <div className="rounded-2xl border border-border bg-white p-5">
          <p className="text-sm text-muted">AI budget</p>
          <p className="mt-1 font-display text-3xl text-pine-deep">
            {budget.unlimited ? "Unlimited" : `$${budget.remainingUsd.toFixed(4)}`}
          </p>
          <p className="mt-1 text-xs text-muted">
            {budget.unlimited
              ? `$${budget.spentUsd.toFixed(4)} tracked this month (${budget.monthKey})`
              : `of $${budget.monthlyBudgetUsd.toFixed(2)} (${budget.monthKey})`}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-white p-5">
          <p className="text-sm text-muted">Discovery runs cached</p>
          <p className="mt-1 font-display text-3xl text-pine-deep">{runs.length}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-white p-5">
        <h3 className="font-display text-xl">Quick actions</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link
            href="/admin/discovery"
            className="rounded-full bg-pine px-4 py-2 text-sm font-semibold text-white"
          >
            Find gift inspiration
          </Link>
          <Link
            href="/admin/wishlists"
            className="rounded-full border border-border px-4 py-2 text-sm font-semibold"
          >
            Manage wishlist
          </Link>
          <Link
            href={`/w/${wishlist.slug}`}
            target="_blank"
            className="rounded-full border border-border px-4 py-2 text-sm font-semibold"
          >
            Preview this list
          </Link>
          <Link
            href="/"
            target="_blank"
            className="rounded-full border border-border px-4 py-2 text-sm font-semibold"
          >
            All public lists
          </Link>
        </div>
      </div>
    </div>
  );
}
