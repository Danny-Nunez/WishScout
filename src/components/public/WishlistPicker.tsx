import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import type { WishlistIndexEntry } from "@/lib/services/publish";
import { BRAND } from "@/lib/constants";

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

function RibbonBow() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 70"
      className="absolute -top-3 left-1/2 z-30 h-12 w-20 -translate-x-1/2 drop-shadow-md sm:-top-4 sm:h-14 sm:w-24"
    >
      <defs>
        <linearGradient id="bow-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e85a5a" />
          <stop offset="55%" stopColor="#c62828" />
          <stop offset="100%" stopColor="#8e1b1b" />
        </linearGradient>
      </defs>
      <path
        d="M60 28 C42 6 18 8 16 24 C14 40 40 42 60 34 C80 42 106 40 104 24 C102 8 78 6 60 28Z"
        fill="url(#bow-red)"
      />
      <ellipse cx="60" cy="34" rx="11" ry="13" fill="url(#bow-red)" />
      <path d="M52 42 L44 68 L60 52 L76 68 L68 42Z" fill="url(#bow-red)" opacity="0.95" />
      <ellipse cx="60" cy="34" rx="5" ry="6" fill="#f3e7c0" opacity="0.35" />
    </svg>
  );
}

function BottomDecor() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[5]">
      <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent_0%,rgba(248,250,252,0.55)_35%,rgba(255,255,255,0.96)_100%)] sm:h-36" />
      <div className="absolute bottom-0 left-0 right-0 h-16 rounded-t-[50%] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.98)_0%,rgba(255,255,255,0.85)_55%,transparent_78%)] sm:h-20" />
      {/* left lantern + gifts */}
      <div className="absolute bottom-6 left-3 hidden opacity-90 sm:bottom-8 sm:left-6 sm:block md:left-10">
        <div className="relative">
          <div className="h-14 w-9 rounded-t-md border border-[#c9a227]/60 bg-gradient-to-b from-[#3a2a18] to-[#1a120c] shadow-[0_0_18px_rgba(255,200,80,0.45)]">
            <div className="nice-list-glow mx-auto mt-2 h-6 w-4 rounded-full bg-[radial-gradient(circle,#ffe08a_0%,#f0a020_55%,transparent_80%)]" />
          </div>
          <div className="absolute -right-7 bottom-0 h-7 w-8 rotate-[-8deg] rounded-sm bg-gradient-to-br from-[#c62828] to-[#8e1b1b] shadow-md">
            <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-[#f3e7c0]/80" />
            <div className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-[#f3e7c0]/80" />
          </div>
          <div className="absolute -left-5 bottom-0 h-5 w-6 rotate-[12deg] rounded-sm bg-gradient-to-br from-[#c9a227] to-[#8a6a12] shadow-md" />
        </div>
      </div>
      {/* right gifts */}
      <div className="absolute bottom-6 right-3 hidden opacity-90 sm:bottom-8 sm:right-6 sm:block md:right-10">
        <div className="relative">
          <div className="h-8 w-10 rotate-[6deg] rounded-sm bg-gradient-to-br from-[#c62828] to-[#9b1c1c] shadow-md">
            <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 bg-[#f3e7c0]" />
            <div className="absolute inset-y-0 left-1/2 w-1.5 -translate-x-1/2 bg-[#f3e7c0]" />
          </div>
          <div className="absolute -left-8 bottom-0 h-6 w-7 -rotate-[10deg] rounded-sm bg-gradient-to-br from-[#2f5d50] to-[#1b3022] shadow-md">
            <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-[#c9a227]/90" />
            <div className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-[#c9a227]/90" />
          </div>
        </div>
      </div>
    </div>
  );
}

function NiceListPortrait({ list, index }: { list: WishlistIndexEntry; index: number }) {
  const { giftCount, reservedCount, pct } = progressFor(list);
  const progressLabel =
    giftCount === 0
      ? "No gifts yet"
      : reservedCount === giftCount
        ? "All gifts reserved"
        : `${reservedCount} of ${giftCount} reserved`;
  const href = `/w/${list.slug}`;

  return (
    <div
      className="nice-list-float group relative mx-auto flex w-full max-w-[10rem] flex-col items-center sm:max-w-[13.75rem]"
      style={{ animationDelay: `${index * 0.35}s` }}
    >
      <Link href={href} className="relative block w-full outline-none" aria-label={`${list.name}'s wishlist`}>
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
          </div>
          <span className="absolute bottom-2 left-1/2 z-10 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white bg-ok shadow-md sm:bottom-3 sm:h-9 sm:w-9">
            <Check className="h-3.5 w-3.5 text-white sm:h-5 sm:w-5" strokeWidth={3} aria-hidden />
          </span>
        </div>
      </Link>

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
          <Link
            href={href}
            className="nice-list-cta mt-2 inline-flex w-full items-center justify-center rounded-full px-2 py-1.5 text-[11px] font-semibold tracking-wide text-white sm:mt-3 sm:px-3 sm:py-2 sm:text-sm"
          >
            View list
          </Link>
        </div>
      </div>
    </div>
  );
}

export function WishlistPicker({ lists }: { lists: WishlistIndexEntry[] }) {
  const count = lists.length;
  const allNice =
    count === 0
      ? "The Nice List is getting ready…"
      : count === 1
        ? `${lists[0].name} is on the Nice List!`
        : count === 2
          ? "Both Kids Are on the Nice List!"
          : `All ${count} Kids Are on the Nice List!`;

  return (
    <main className="relative min-h-screen overflow-hidden text-snow">
      <div className="absolute inset-0">
        <Image
          src="/images/nice-list-village.webp"
          alt=""
          fill
          priority
          className="object-cover object-[center_35%] scale-105"
          sizes="100vw"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,16,28,0.5)_0%,rgba(12,22,36,0.28)_40%,rgba(10,18,28,0.55)_78%,rgba(14,22,32,0.75)_100%)]"
        />
        <div aria-hidden className="absolute inset-0 backdrop-blur-[2px] sm:backdrop-blur-[2.5px]" />
      </div>

      <div className="snowfall" aria-hidden>
        {Array.from({ length: 18 }, (_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 17) % 100}%`,
              animationDuration: `${8 + (i % 7)}s`,
              animationDelay: `${(i % 5) * 0.7}s`,
              width: `${4 + (i % 3)}px`,
              height: `${4 + (i % 3)}px`,
              opacity: 0.35 + (i % 4) * 0.12,
            }}
          />
        ))}
      </div>

      <BottomDecor />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col items-center px-4 pb-24 pt-0 sm:px-8 sm:pb-28">
        <div className="relative w-full max-w-xl">
          {/* Hanging bars — page top → into the wooden sign */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[18%] right-[18%] top-0 z-[1] h-[calc(100%-5rem)] sm:h-[calc(100%-6rem)]"
          >
            <div className="absolute inset-y-0 left-0 w-[3px] rounded-full bg-gradient-to-b from-[#f0d78c] via-[#d4b06a] to-[#8a6a12] shadow-[0_0_8px_rgba(212,176,106,0.35)]" />
            <div className="absolute inset-y-0 right-0 w-[3px] rounded-full bg-gradient-to-b from-[#f0d78c] via-[#d4b06a] to-[#8a6a12] shadow-[0_0_8px_rgba(212,176,106,0.35)]" />
          </div>

          <div className="animate-fade-up relative z-10 flex items-center justify-center gap-2.5 pt-5 sm:gap-3 sm:pt-6">
            <Image
              src="/images/branding/wishscouts-mark.svg"
              alt=""
              width={40}
              height={40}
              className="h-9 w-9 drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)] sm:h-11 sm:w-11"
              priority
            />
            <span className="font-display text-2xl font-semibold tracking-wide text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] sm:text-3xl">
              {BRAND.name}
            </span>
          </div>

          <div
            className="animate-fade-up relative z-10 mt-5 sm:mt-6"
            style={{ animationDelay: "80ms" }}
          >
            <div
              aria-hidden
              className="nice-list-snow-cap absolute -top-3 left-[7%] right-[7%] z-20 h-5 rounded-[50%] sm:-top-4 sm:h-7"
            />
            <RibbonBow />

            <div className="nice-list-wood relative overflow-visible rounded-2xl px-5 pb-10 pt-8 text-center sm:rounded-3xl sm:px-10 sm:pb-11 sm:pt-11">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl opacity-[0.28] sm:rounded-3xl"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, transparent 0 11px, rgba(0,0,0,0.08) 11px 12px)",
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#f3e7c0]/25 sm:rounded-3xl"
              />
              <h1 className="nice-list-script relative text-[2.85rem] leading-[1.05] text-[#f4d56a] drop-shadow-[0_2px_0_rgba(90,40,10,0.55),0_0_24px_rgba(244,213,106,0.35)] sm:text-6xl md:text-7xl">
                Santa&apos;s Nice List
              </h1>
              <p
                className="absolute bottom-0 left-1/2 z-20 inline-flex max-w-[min(100%,20rem)] -translate-x-1/2 translate-y-1/2 items-center gap-1.5 rounded-full border-2 border-[#d4b06a] bg-[#2f5d50] px-3 py-1.5 text-center text-[11px] font-semibold leading-snug text-white shadow-[0_10px_24px_rgba(0,0,0,0.35)] sm:gap-2 sm:px-6 sm:py-2.5 sm:text-base"
                style={{ animationDelay: "140ms" }}
              >
                <Check className="h-4 w-4 shrink-0 text-[#b8f0d0]" strokeWidth={3} aria-hidden />
                {allNice}
              </p>
            </div>
          </div>
        </div>

        {count === 0 ? (
          <p className="animate-fade-up mt-14 max-w-md rounded-2xl border border-white/20 bg-black/35 px-5 py-8 text-center text-white/85 backdrop-blur-sm">
            No public wishlists are ready yet. Check back soon.
          </p>
        ) : (
          <ul
            id="scouts"
            className="animate-fade-up mt-12 grid w-full list-none grid-cols-2 justify-items-center gap-x-3 gap-y-6 px-1 sm:mt-14 sm:gap-x-12 sm:gap-y-10 sm:px-0"
            style={{ animationDelay: "200ms" }}
          >
            {lists.map((list, index) => (
              <li key={list.slug} className="w-full min-w-0 max-w-[13.75rem]">
                <NiceListPortrait list={list} index={index} />
              </li>
            ))}
          </ul>
        )}

      </div>
    </main>
  );
}
