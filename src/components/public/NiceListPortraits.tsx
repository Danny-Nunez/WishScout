"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { Check, Loader2 } from "lucide-react";
import type { WishlistIndexEntry } from "@/lib/services/publish";

function progressFor(list: WishlistIndexEntry) {
  const giftCount = list.giftCount ?? 0;
  const reservedCount = Math.min(list.reservedCount ?? 0, giftCount);
  const pct = giftCount === 0 ? 0 : Math.round((reservedCount / giftCount) * 100);
  return { giftCount, reservedCount, pct };
}

function HollyAccent({ side }: { side: "left" | "right" }) {
  const flip = side === "right" ? "scale-x-[-1]" : "";
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 36"
      className={`pointer-events-none absolute top-0.5 h-5 w-5 text-[#1f6f54] sm:top-1 sm:h-8 sm:w-8 ${
        side === "left" ? "left-0 sm:-left-1.5" : "right-0 sm:-right-1.5"
      } ${flip}`}
      fill="currentColor"
    >
      <path d="M8 20c2-7 7-11 12-12-3 4-3 9-1 13-5 0-9 2-11 6 0-3 0-5 0-7z" opacity="0.9" />
      <path d="M22 8c6 1 10 6 11 12-4-1-8 0-11 3 1-5 1-10 0-15z" opacity="0.85" />
      <circle cx="18" cy="22" r="2.4" fill="#c62828" />
      <circle cx="23" cy="20" r="2.1" fill="#d32f2f" />
      <circle cx="20" cy="26" r="2" fill="#b71c1c" />
    </svg>
  );
}

function NiceListPortrait({
  list,
  index,
  busy,
  active,
  onOpen,
}: {
  list: WishlistIndexEntry;
  index: number;
  busy: boolean;
  active: boolean;
  onOpen: (slug: string, name: string) => void;
}) {
  const { giftCount, reservedCount, pct } = progressFor(list);
  const progressLabel =
    giftCount === 0
      ? "No gifts yet"
      : reservedCount === giftCount
        ? "All gifts reserved"
        : `${reservedCount} of ${giftCount} reserved`;

  return (
    <div
      className="nice-list-float group relative mx-auto flex w-full max-w-[10rem] flex-col items-center sm:max-w-[13.75rem]"
      style={{ animationDelay: `${index * 0.35}s` }}
    >
      <button
        type="button"
        onClick={() => onOpen(list.slug, list.name)}
        disabled={busy}
        className="relative block w-full cursor-pointer outline-none disabled:cursor-wait"
        aria-label={`Open ${list.name}'s wishlist`}
      >
        <div className="nice-list-frame relative aspect-[4/5] w-full rounded-[999px_999px_42%_42%] p-[4px] sm:p-[6px]">
          <div className="relative h-full w-full overflow-hidden rounded-[999px_999px_40%_40%] bg-[#1a1420]">
            {list.profileImageUrl ? (
              <Image
                src={list.profileImageUrl}
                alt=""
                fill
                className="object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                sizes="(max-width: 640px) 42vw, 220px"
                priority={index < 2}
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center font-display text-4xl text-gold-soft sm:text-5xl">
                {list.name.slice(0, 1).toUpperCase()}
              </span>
            )}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(255,220,120,0.22),transparent_48%)]"
            />
            {active ? (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#1a1420]/55 backdrop-blur-[1px]">
                <Loader2 className="h-8 w-8 animate-spin text-gold-soft" aria-hidden />
              </div>
            ) : null}
          </div>
          <span className="absolute bottom-2 left-1/2 z-10 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white bg-ok shadow-md sm:bottom-3 sm:h-9 sm:w-9">
            <Check className="h-3.5 w-3.5 text-white sm:h-5 sm:w-5" strokeWidth={3} aria-hidden />
          </span>
        </div>
      </button>

      <div className="nice-list-plaque relative z-10 -mt-2 w-full rounded-xl px-2 pb-3 pt-3.5 text-center sm:w-[108%] sm:rounded-2xl sm:px-4 sm:pb-4 sm:pt-5">
        <HollyAccent side="left" />
        <HollyAccent side="right" />
        <p className="font-display text-lg leading-tight text-pine-deep sm:text-2xl">{list.name}</p>
        <p className="mt-0.5 text-[10px] font-semibold text-ink/75 sm:text-xs">On the Nice List</p>
        <div className="mt-2 px-0.5 sm:mt-3">
          <div
            className="h-2 overflow-hidden rounded-full bg-[#d9c9a4] shadow-[inset_0_1px_2px_rgba(0,0,0,0.18)] sm:h-2.5"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${list.name}: ${progressLabel}`}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2f5d50] to-[#1f6f54] transition-[width] duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="mt-1 text-[10px] font-semibold leading-snug text-pine-deep/80 sm:mt-1.5 sm:text-xs">
            {progressLabel}
          </p>
          <button
            type="button"
            onClick={() => onOpen(list.slug, list.name)}
            disabled={busy}
            aria-busy={active}
            className="nice-list-cta mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-2 py-1.5 text-[11px] font-semibold tracking-wide text-white disabled:cursor-wait sm:mt-3 sm:px-3 sm:py-2 sm:text-sm"
          >
            {active ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin sm:h-4 sm:w-4" aria-hidden />
                Opening…
              </>
            ) : (
              "View list"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export function NiceListPortraits({ lists }: { lists: WishlistIndexEntry[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [opening, setOpening] = useState<{ slug: string; name: string } | null>(null);

  useEffect(() => {
    if (!opening) return;
    const previous = document.body.style.cursor;
    document.body.style.cursor = "wait";
    return () => {
      document.body.style.cursor = previous;
    };
  }, [opening]);

  function openList(slug: string, name: string) {
    if (opening || isPending) return;
    setOpening({ slug, name });
    startTransition(() => {
      router.push(`/w/${slug}`);
    });
  }

  const busy = Boolean(opening) || isPending;

  return (
    <>
      <ul
        id="scouts"
        className="animate-fade-up mt-12 grid w-full list-none grid-cols-2 justify-items-center gap-x-3 gap-y-6 px-1 sm:mt-14 sm:gap-x-12 sm:gap-y-10 sm:px-0"
        style={{ animationDelay: "200ms" }}
      >
        {lists.map((list, index) => (
          <li key={list.slug} className="w-full min-w-0 max-w-[13.75rem]">
            <NiceListPortrait
              list={list}
              index={index}
              busy={busy}
              active={opening?.slug === list.slug}
              onOpen={openList}
            />
          </li>
        ))}
      </ul>

      {opening ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0b1520]/55 px-6 backdrop-blur-[2px]"
          role="status"
          aria-live="polite"
          aria-busy="true"
        >
          <div className="flex max-w-sm flex-col items-center gap-3 rounded-2xl border border-[#d4b06a]/50 bg-[#1b3022]/95 px-6 py-5 text-center shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
            <Loader2 className="h-8 w-8 animate-spin text-[#f4d56a]" aria-hidden />
            <p className="font-display text-lg text-white">Opening {opening.name}&apos;s list…</p>
            <p className="text-sm text-white/75">Hang tight — loading gifts and prices.</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
