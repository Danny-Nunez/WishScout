import Image from "next/image";
import Link from "next/link";
import type { WishlistIndexEntry } from "@/lib/services/publish";
import { BRAND } from "@/lib/constants";

export function WishlistPicker({ lists }: { lists: WishlistIndexEntry[] }) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-snow text-ink">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(232,245,233,0.9),_transparent_55%),linear-gradient(180deg,#f7fbf7_0%,#eef6ef_45%,#f7f8f7_100%)]"
      />
      <div className="relative mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-5 py-16 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pine">
          {BRAND.name}
        </p>
        <h1 className="mt-3 font-display text-4xl text-pine-deep sm:text-5xl">
          Whose list?
        </h1>
        <p className="mt-3 max-w-xl text-base text-muted sm:text-lg">
          Pick a wishlist to browse gifts and reserve something special.
        </p>

        {lists.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-dashed border-border bg-white/80 px-5 py-10 text-center text-muted">
            No public wishlists have been published yet.
          </p>
        ) : (
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {lists.map((list) => (
              <li key={list.slug}>
                <Link
                  href={`/w/${list.slug}`}
                  className="group flex items-center gap-4 rounded-2xl border border-border bg-white/90 p-4 shadow-[0_10px_30px_rgba(27,48,34,0.06)] transition hover:-translate-y-0.5 hover:border-pine/40 hover:shadow-[0_14px_36px_rgba(27,48,34,0.1)]"
                >
                  <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-pine-soft">
                    {list.profileImageUrl ? (
                      <Image
                        src={list.profileImageUrl}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center font-display text-2xl text-pine">
                        {list.name.slice(0, 1).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-xl text-pine-deep group-hover:text-pine">
                      {list.name}
                    </p>
                    <p className="truncate text-sm text-muted">{list.title}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
