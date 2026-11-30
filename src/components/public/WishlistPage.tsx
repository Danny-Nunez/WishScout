"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Gift,
  Heart,
  MoreVertical,
  Share2,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import type { Product, WishlistDocument } from "@/lib/schemas/wishlist";
import {
  computeDisplayOffer,
  computeDisplayPrice,
  computeSavings,
  formatUsd,
  sortOffersByPrice,
} from "@/lib/pricing/calculate";
import { isQualifyingNewOffer } from "@/lib/pricing/condition";
import { sortProducts } from "@/lib/pricing/sort";
import { BRAND } from "@/lib/constants";
import { retailerLogoUrl } from "@/lib/url/retailer-from-url";
import {
  VillageHeroBackground,
  type VillageHeroHandle,
} from "@/components/public/village-hero/VillageHeroBackground";
import { CloudEdge } from "@/components/public/CloudEdge";
import { burstConfetti } from "@/lib/ui/confetti";
import {
  isWishlistMusicMuted,
  playWishlistMusic,
  playWishlistMusicOnce,
  setWishlistMusicMuted,
  stopWishlistMusic,
  unlockWishlistMusic,
} from "@/lib/ui/wishlist-audio";
import { sanitizeProductDescription, toFirstName } from "@/lib/security/sanitize";
import WishlistWelcome from "@/components/public/WishlistWelcome";

type Props = {
  initialData: WishlistDocument;
  /** Public URL slug for refresh + reservations */
  slug: string;
};

function formatChecked(value: string | null): string {
  if (!value) return "Not checked yet";
  try {
    return new Intl.DateTimeFormat("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

function formatProductTitle(value: string): string {
  return value
    .split(" ")
    .filter(Boolean)
    .map((word) =>
      word
        .split("-")
        .map((part) =>
          part ? `${part.charAt(0).toUpperCase()}${part.slice(1).toLowerCase()}` : part,
        )
        .join("-"),
    )
    .join(" ");
}

export function WishlistPage({ initialData, slug }: Props) {
  const [data, setData] = useState(initialData);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied">("idle");
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [reservingId, setReservingId] = useState<string | null>(null);
  const [reserveError, setReserveError] = useState<Record<string, string>>({});
  const [shareMenuOpen, setShareMenuOpen] = useState(false);
  const [welcomed, setWelcomed] = useState(false);
  const [musicMuted, setMusicMuted] = useState(false);
  const villageRef = useRef<VillageHeroHandle>(null);
  const shareMenuRef = useRef<HTMLDivElement>(null);
  const welcomedRef = useRef(false);

  function toggleMusicMute() {
    const nextMuted = !isWishlistMusicMuted();
    setWishlistMusicMuted(nextMuted);
    setMusicMuted(nextMuted);
  }

  const wishlistId = slug || data.profile.name.trim().toLowerCase().replace(/\s+/g, "-") || "wishlist";

  const enterWishlist = useCallback((soundEnabled: boolean, options?: { immediate?: boolean }) => {
    if (welcomedRef.current) return;
    welcomedRef.current = true;
    unlockWishlistMusic();
    if (soundEnabled) {
      setWishlistMusicMuted(false);
      setMusicMuted(false);
      void playWishlistMusic();
    } else {
      setWishlistMusicMuted(true);
      setMusicMuted(true);
    }
    if (options?.immediate) {
      setWelcomed(true);
      return;
    }
    window.setTimeout(() => setWelcomed(true), 700);
  }, []);

  async function updateReservation(productId: string, name: string) {
    const firstName = toFirstName(name);
    if (!firstName) {
      setReserveError((prev) => ({ ...prev, [productId]: "Please enter your first name." }));
      return;
    }
    setReserveError((prev) => ({ ...prev, [productId]: "" }));
    setReservingId(productId);
    try {
      const res = await fetch("/api/public/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          name: firstName,
          slug,
          action: "reserve",
        }),
      });
      const json = (await res.json()) as {
        reservation?: { reservedByName: string | null; reservedAt: string | null };
        error?: string;
      };
      if (!res.ok) throw new Error(json.error || "Could not update reservation");
      setData((prev) => ({
        ...prev,
        products: prev.products.map((product) =>
          product.id === productId
            ? {
                ...product,
                reservedByName: json.reservation?.reservedByName ?? null,
                reservedAt: json.reservation?.reservedAt ?? null,
              }
            : product,
        ),
      }));
      setSelectedProductId(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      burstConfetti();
      // Scout delivers the wish, then Santa celebrates — play the track once.
      void playWishlistMusicOnce();
      villageRef.current?.addWish(firstName);
      villageRef.current?.celebrate();
    } catch (err) {
      setReserveError((prev) => ({
        ...prev,
        [productId]: err instanceof Error ? err.message : "Could not update reservation",
      }));
    } finally {
      setReservingId(null);
    }
  }

  useEffect(() => {
    let cancelled = false;
    const refresh = async () => {
      try {
        const apiUrl = `/api/public/wishlist?slug=${encodeURIComponent(slug)}&ts=${Date.now()}`;
        const fileUrl = `/data/lists/${encodeURIComponent(slug)}.json?ts=${Date.now()}`;
        let res = await fetch(apiUrl, { cache: "no-store" });
        if (!res.ok) res = await fetch(fileUrl, { cache: "no-store" });
        if (!res.ok) return;
        const json = (await res.json()) as WishlistDocument;
        if (!cancelled) setData(json);
      } catch {
        // Keep SSR/build-time data if live JSON is unavailable.
      }
    };
    void refresh();
    const id = window.setInterval(refresh, 8000);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, [slug]);

  useEffect(() => {
    if (!shareMenuOpen) return;
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (shareMenuRef.current && target && !shareMenuRef.current.contains(target)) {
        setShareMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShareMenuOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [shareMenuOpen]);

  useEffect(() => {
    if (welcomed) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [welcomed]);

  const products = useMemo(
    () => sortProducts(data.products, data.display.defaultSort),
    [data.products, data.display.defaultSort],
  );

  const selectedProduct = useMemo(
    () => products.find((product) => product.id === selectedProductId) ?? null,
    [products, selectedProductId],
  );

  const giftCount = data.products.length;
  const introMessage =
    data.profile.welcomeMessage?.trim() ||
    `Welcome to ${data.profile.name}'s wishlist! Pick a gift, reserve it, and watch our little scouts bring Christmas to life.`;
  const reservedCount = useMemo(
    () => products.filter((product) => Boolean(product.reservedByName)).length,
    [products],
  );
  const remainingCount = Math.max(0, giftCount - reservedCount);
  const progressPct = giftCount === 0 ? 0 : Math.round((reservedCount / giftCount) * 100);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 2000);
    } catch {
      setCopyState("idle");
    }
  }

  async function shareWishlist() {
    villageRef.current?.buildCottage();
    const shareData = {
      title: data.config.shareTitle,
      text: data.profile.welcomeMessage,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // fall through to copy
      }
    }
    await copyLink();
  }

  return (
    <div className="min-h-screen bg-snow">
      {welcomed ? (
        <button
          type="button"
          onClick={toggleMusicMute}
          aria-label={musicMuted ? "Unmute Christmas music" : "Mute Christmas music"}
          aria-pressed={musicMuted}
          className="fixed bottom-5 right-5 z-[60] inline-flex items-center gap-2 rounded-full border border-border bg-white/95 px-4 py-2.5 text-sm font-semibold text-pine-deep shadow-[var(--shadow)] backdrop-blur transition hover:bg-ivory"
        >
          {musicMuted ? (
            <VolumeX className="h-4 w-4" aria-hidden />
          ) : (
            <Volume2 className="h-4 w-4" aria-hidden />
          )}
          {musicMuted ? "Unmute" : "Mute"}
        </button>
      ) : null}

      {!welcomed ? (
        <WishlistWelcome
          name={data.profile.name}
          avatarUrl={data.profile.profileImageUrl ?? undefined}
          wishlistId={wishlistId}
          onEnter={enterWishlist}
        />
      ) : null}

      <section className="sticky top-0 z-0 h-[300px] overflow-hidden bg-[#1d4657] sm:h-[360px] md:h-[400px]">
        <VillageHeroBackground
          ref={villageRef}
          className="pointer-events-none absolute inset-0 z-0 block h-full w-full"
          initialGifts={initialData.products
            .map((product) => product.reservedByName)
            .filter((value): value is string => Boolean(value))}
        />
        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col px-4 pt-4 pb-4 sm:px-6 sm:pt-5 sm:pb-5">
          <div className="animate-fade-up flex items-center gap-3 sm:gap-4">
            <Image
              src={data.profile.profileImageUrl || "/images/decorations/profile-placeholder.svg"}
              alt={
                data.profile.profileImageUrl
                  ? `${data.profile.name}'s profile photo`
                  : "Decorative profile placeholder"
              }
              width={96}
              height={96}
              className="h-16 w-16 shrink-0 rounded-full border-[3px] border-white object-cover shadow-[0_6px_16px_rgba(0,0,0,0.35)] sm:h-[4.5rem] sm:w-[4.5rem]"
              priority
            />
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-lg font-bold leading-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] sm:text-2xl md:text-[1.75rem]">
                {data.profile.name}&apos;s Christmas Wishlist
              </h1>
              <p className="holiday-ribbon mt-2 origin-left scale-90 gap-1.5 sm:mt-2.5 sm:scale-100">
                <Gift className="h-3.5 w-3.5 shrink-0 text-[#ffd85c]" strokeWidth={2} aria-hidden />
                {giftCount} {giftCount === 1 ? "gift" : "gifts"}
              </p>
            </div>
            <div className="relative shrink-0 sm:hidden" ref={shareMenuRef}>
              <button
                type="button"
                onClick={() => setShareMenuOpen((open) => !open)}
                aria-label="Share options"
                aria-expanded={shareMenuOpen}
                aria-haspopup="menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/45 bg-white/90 text-pine-deep shadow-sm backdrop-blur"
              >
                <MoreVertical className="h-5 w-5" aria-hidden />
              </button>
              {shareMenuOpen ? (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+0.4rem)] z-20 min-w-[10.5rem] overflow-hidden rounded-2xl border border-border bg-card py-1 shadow-[var(--shadow)]"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setShareMenuOpen(false);
                      void shareWishlist();
                    }}
                    className="flex w-full items-center gap-2 px-3.5 py-2.5 text-left text-sm font-semibold text-pine-deep hover:bg-ivory"
                  >
                    <Share2 className="h-4 w-4" aria-hidden />
                    Share
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setShareMenuOpen(false);
                      void copyLink();
                    }}
                    className="flex w-full items-center gap-2 px-3.5 py-2.5 text-left text-sm font-semibold text-pine-deep hover:bg-ivory"
                  >
                    <Copy className="h-4 w-4" aria-hidden />
                    {copyState === "copied" ? "Copied" : "Copy link"}
                  </button>
                </div>
              ) : null}
            </div>
            <div className="hidden flex-wrap items-center gap-2 sm:ml-auto sm:flex">
              <button
                type="button"
                onClick={() => void shareWishlist()}
                className="inline-flex items-center gap-2 rounded-full bg-cranberry px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-cranberry-hover"
              >
                <Share2 className="h-4 w-4" aria-hidden />
                Share
              </button>
              <button
                type="button"
                onClick={() => void copyLink()}
                className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/90 px-4 py-2 text-sm font-semibold text-pine-deep shadow-sm backdrop-blur transition hover:bg-white"
              >
                <Copy className="h-4 w-4" aria-hidden />
                {copyState === "copied" ? "Copied" : "Copy link"}
              </button>
            </div>
          </div>
        </div>
      </section>

      <div
        className={`relative z-10 -mt-5 bg-snow [--hero-reveal-shift:305px] sm:-mt-7 sm:[--hero-reveal-shift:365px] md:[--hero-reveal-shift:405px] ${
          welcomed ? "animate-hero-uncover" : "hero-uncover-pending"
        }`}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-14 -translate-y-[55%] sm:h-16 sm:-translate-y-[52%]"
          aria-hidden="true"
        >
          <CloudEdge className="block h-full w-full" />
        </div>

        <main className="relative z-10 mx-auto max-w-6xl px-4 pb-6 pt-4 sm:px-6 sm:pb-8 sm:pt-5">
          <p
            className={`relative z-10 mb-5 w-full text-sm leading-relaxed text-muted sm:mb-6 sm:text-base ${
              welcomed ? "animate-hero-sheet-fade" : "hero-sheet-fade-pending"
            }`}
          >
            {introMessage}
          </p>

          {giftCount > 0 ? (
            <div
              className={`relative z-10 mb-6 sm:mb-8 ${
                welcomed ? "animate-hero-sheet-fade" : "hero-sheet-fade-pending"
              }`}
            >
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="font-display text-xl text-pine-deep sm:text-2xl">
                    {reservedCount === giftCount
                      ? "Every wish is covered"
                      : `${reservedCount} of ${giftCount} gifts reserved`}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {remainingCount === 0
                      ? "The village tree is full — thank you, family."
                      : remainingCount === 1
                        ? "1 gift still waiting. Reserve it and a scout will deliver a wish to the village."
                        : `${remainingCount} gifts still waiting. Reserve one and a scout will deliver a wish to the village.`}
                  </p>
                </div>
                <p className="text-sm font-semibold text-pine">{progressPct}%</p>
              </div>
              <div
                className="mt-3 h-2.5 overflow-hidden rounded-full bg-pine-soft"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progressPct}
                aria-label={`${reservedCount} of ${giftCount} gifts reserved`}
              >
                <div
                  className={`h-full rounded-full transition-[width,background-color] duration-700 ease-out ${
                    remainingCount === 0 ? "bg-gold" : "bg-pine"
                  }`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          ) : null}

        {products.length === 0 ? (
          <div
            className={`rounded-[1.5rem] border border-dashed border-border bg-ivory px-6 py-16 text-center ${
              welcomed ? "animate-hero-sheet-fade" : "hero-sheet-fade-pending"
            }`}
          >
            <Sparkles className="mx-auto mb-3 h-8 w-8 text-gold" aria-hidden />
            <h2 className="font-display text-2xl text-pine-deep">No gifts yet</h2>
            <p className="mt-2 text-muted">
              Check back soon for {data.profile.name}&apos;s wishlist.
            </p>
          </div>
        ) : (
          <ul
            className={`grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 ${
              welcomed ? "animate-hero-sheet-fade" : "hero-sheet-fade-pending"
            }`}
          >
            {products.map((product, index) => (
              <li
                key={product.id}
                className="animate-fade-up"
                style={{ animationDelay: `${Math.min(index, 6) * 60}ms` }}
              >
                <ProductTile
                  product={product}
                  showDemoBadge={data.display.showDemoBadge}
                  imageBroken={Boolean(brokenImages[product.id])}
                  onOpen={() => setSelectedProductId(product.id)}
                  onImageError={() =>
                    setBrokenImages((prev) => ({ ...prev, [product.id]: true }))
                  }
                />
              </li>
            ))}
          </ul>
        )}

        {selectedProduct ? (
          <ProductDetailModal
            product={selectedProduct}
            showDemoBadge={data.display.showDemoBadge}
            imageBroken={Boolean(brokenImages[selectedProduct.id])}
            reserving={reservingId === selectedProduct.id}
            reserveError={reserveError[selectedProduct.id] || null}
            onClose={() => setSelectedProductId(null)}
            onImageError={() =>
              setBrokenImages((prev) => ({ ...prev, [selectedProduct.id]: true }))
            }
            onReserve={(name) => void updateReservation(selectedProduct.id, name)}
          />
        ) : null}

        </main>
      </div>

      <footer className="relative z-10 mt-auto border-t border-border bg-pine-deep text-ivory">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="relative inline-flex h-6 w-6 items-center justify-center text-festive-pink">
                  <Heart className="h-6 w-6 fill-current" aria-hidden />
                  <Sparkles
                    className="absolute h-3.5 w-3.5 text-white"
                    strokeWidth={2.2}
                    aria-hidden
                  />
                </span>
                <p className="font-display text-2xl">WishScouts</p>
              </div>
            </div>
            <p className="mt-1 text-sm text-ivory/80">
              A project by {BRAND.company}. Festive wishlist scouting for families.
            </p>
            <p className="mt-2 text-xs text-ivory/65">
              Prices shown are previously observed advertised prices. Please verify on the
              retailer&apos;s site before purchasing.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ImageLightbox({
  src,
  alt,
  onClose,
}: {
  src: string;
  alt: string;
  onClose: () => void;
}) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onCloseRef.current();
    }
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return createPortal(
    <div
      className="fixed inset-0 z-[80] overflow-y-auto bg-pine-deep/80"
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={() => onCloseRef.current()}
    >
      <button
        type="button"
        onClick={() => onCloseRef.current()}
        aria-label="Close image"
        className="fixed right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-snow text-pine-deep shadow-md sm:right-6 sm:top-6"
      >
        <X className="h-5 w-5" aria-hidden />
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="block h-auto w-full"
        onClick={(event) => event.stopPropagation()}
      />
    </div>,
    document.body,
  );
}

function ProductTile({
  product,
  showDemoBadge,
  imageBroken,
  onOpen,
  onImageError,
}: {
  product: Product;
  showDemoBadge: boolean;
  imageBroken: boolean;
  onOpen: () => void;
  onImageError: () => void;
}) {
  const lowest = computeDisplayPrice(product);
  const preferred = computeDisplayOffer(product);
  const logoUrl = preferred
    ? retailerLogoUrl({ url: preferred.url, retailer: preferred.retailer })
    : product.sourceUrl
      ? retailerLogoUrl({ url: product.sourceUrl })
      : null;
  const isReserved = Boolean(product.reservedByName);
  const displayName = formatProductTitle(product.name);
  const imageSrc =
    product.imageUrl && !imageBroken
      ? product.imageUrl
      : "/images/decorations/profile-placeholder.svg";

  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-card text-left shadow-[var(--shadow)] transition hover:-translate-y-0.5 hover:border-pine ${
        isReserved ? "border-gold/60" : "border-border"
      }`}
    >
      <div className="relative aspect-square w-full bg-ivory">
        <Image
          src={imageSrc}
          alt=""
          fill
          className="object-cover transition duration-300 group-hover:scale-[1.03]"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          onError={onImageError}
        />
        {isReserved ? (
          <>
            <div className="absolute inset-0 z-10 bg-pine-deep/20" aria-hidden="true" />
            <span className="absolute left-1/2 top-1/2 z-20 max-w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-md bg-pine-deep/90 px-3 py-1.5 text-center shadow-md">
              <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-white sm:text-xs">
                Reserved
              </span>
            </span>
          </>
        ) : null}
        {product.isTopWish ? (
          <span className="absolute left-2 top-2 z-20 inline-flex items-center gap-1 rounded-full bg-cranberry px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white sm:px-2.5 sm:text-xs">
            <Star className="h-3 w-3 fill-current" aria-hidden />
            Top
          </span>
        ) : null}
        {showDemoBadge && product.isDemo ? (
          <span className="absolute bottom-2 left-2 z-20 rounded-full bg-pine-deep/90 px-2 py-0.5 text-[10px] font-semibold text-white">
            Demo
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-3.5">
        <h2 className="h-10 overflow-hidden font-display text-base leading-5 text-pine-deep sm:h-11 sm:text-lg sm:leading-[1.375rem]">
          <span className="line-clamp-2 break-words">{displayName}</span>
        </h2>
        <div className="mt-auto flex flex-col gap-2">
          <p className="flex items-center gap-2 font-display text-lg text-pine-deep sm:text-xl">
            {logoUrl ? (
              <Image
                src={logoUrl}
                alt={preferred?.retailer ? `${preferred.retailer} logo` : "Retailer"}
                width={18}
                height={18}
                className="h-[1.125rem] w-[1.125rem] shrink-0 rounded-sm bg-white object-contain sm:h-5 sm:w-5"
                unoptimized
              />
            ) : null}
            <span>{formatUsd(lowest ?? product.originalPrice)}</span>
          </p>
          {isReserved ? (
            <span className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-pine-soft px-3 py-2.5 text-xs font-semibold text-pine sm:text-sm">
              <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} aria-hidden />
              Reserved{product.reservedByName ? ` by ${product.reservedByName}` : ""}
            </span>
          ) : (
            <span className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-pine px-3 py-2.5 text-xs font-semibold text-white sm:text-sm">
              <Gift className="h-3.5 w-3.5 shrink-0" aria-hidden />
              Reserve gift
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

function ProductDetailModal({
  product,
  showDemoBadge,
  imageBroken,
  reserving,
  reserveError,
  onClose,
  onImageError,
  onReserve,
}: {
  product: Product;
  showDemoBadge: boolean;
  imageBroken: boolean;
  reserving: boolean;
  reserveError: string | null;
  onClose: () => void;
  onImageError: () => void;
  onReserve: (name: string) => void;
}) {
  const [reserveName, setReserveName] = useState("");
  const [imageOpen, setImageOpen] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const lowest = computeDisplayPrice(product);
  const preferred = computeDisplayOffer(product);
  const newOffers = product.offers.filter(isQualifyingNewOffer);
  const description = sanitizeProductDescription(product.description);
  const savings =
    product.originalPrice != null && lowest != null && product.originalPrice > lowest
      ? Math.round((product.originalPrice - lowest) * 100) / 100
      : computeSavings(product);
  const logoUrl = preferred
    ? retailerLogoUrl({ url: preferred.url, retailer: preferred.retailer })
    : null;
  const isReserved = Boolean(product.reservedByName);
  const displayName = formatProductTitle(product.name);
  const canZoom = Boolean(product.imageUrl) && !imageBroken;
  const imageSrc = canZoom
    ? product.imageUrl!
    : "/images/decorations/profile-placeholder.svg";

  const variationBits = [
    product.preferredColor ? `Color: ${product.preferredColor}` : null,
    product.preferredSize ? `Size: ${product.preferredSize}` : null,
    product.preferredVariation ? product.preferredVariation : null,
  ].filter(Boolean);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onCloseRef.current();
    }
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return createPortal(
    <>
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-pine-deep/70 p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={displayName}
      onClick={() => onCloseRef.current()}
    >
      <div
        className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-[1.75rem] border border-border bg-card shadow-[var(--shadow)] sm:max-w-4xl sm:rounded-[1.75rem]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onCloseRef.current()}
          aria-label="Close details"
          className="absolute right-3 top-3 z-30 inline-flex h-9 w-9 items-center justify-center rounded-full bg-snow/95 text-pine-deep shadow-md"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>

        <div className="grid gap-0 sm:grid-cols-[minmax(260px,40%)_1fr] sm:items-start">
          <div className="p-4 sm:p-5 sm:pr-2">
            <button
              type="button"
              className={`relative mx-auto block w-full max-w-sm overflow-hidden rounded-2xl text-left disabled:opacity-100 sm:mx-0 ${
                canZoom ? "cursor-zoom-in" : "cursor-default"
              }`}
              onClick={() => {
                if (canZoom) setImageOpen(true);
              }}
              aria-label={canZoom ? `View full image of ${displayName}` : undefined}
              disabled={!canZoom}
            >
              <Image
                src={imageSrc}
                alt={displayName}
                width={900}
                height={900}
                className="mx-auto h-auto max-h-[min(52vh,420px)] w-full object-contain"
                sizes="(max-width: 640px) 100vw, 40vw"
                onError={onImageError}
              />
              {isReserved ? (
                <>
                  <div className="absolute inset-0 z-10 bg-pine-deep/20" aria-hidden="true" />
                  <span className="absolute left-1/2 top-1/2 z-20 max-w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-md bg-pine-deep/90 px-5 py-2.5 text-center shadow-md">
                    <span className="block text-xs font-bold uppercase tracking-[0.14em] text-white sm:text-sm">
                      Reserved
                    </span>
                  </span>
                </>
              ) : null}
              {product.isTopWish ? (
                <span className="absolute left-3 top-3 z-20 inline-flex items-center gap-1 rounded-full bg-cranberry px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  <Star className="h-3.5 w-3.5 fill-current" aria-hidden />
                  Top wish
                </span>
              ) : null}
              {showDemoBadge && product.isDemo ? (
                <span className="absolute bottom-3 left-3 z-20 rounded-full bg-pine-deep/90 px-3 py-1 text-xs font-semibold text-white">
                  Demonstration data
                </span>
              ) : null}
            </button>
          </div>

          <div className="flex flex-col gap-4 p-5 pt-0 sm:p-6 sm:pl-4 sm:pt-5">
            <div className="pr-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-pine">
                {product.category}
              </p>
              <h2 className="mt-1 font-display text-2xl text-pine-deep sm:text-3xl">
                {displayName}
              </h2>
              {description ? (
                <p className="mt-2 text-muted">{description}</p>
              ) : null}
              {variationBits.length ? (
                <p className="mt-2 text-sm font-medium text-ink">{variationBits.join(" · ")}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-3">
              <div className="rounded-2xl bg-ivory px-4 py-3 text-left">
                {preferred ? (
                  <div className="mb-2 flex items-center justify-start gap-2">
                    {logoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={logoUrl}
                        alt=""
                        width={20}
                        height={20}
                        className="h-5 w-5 rounded-sm bg-white object-contain"
                      />
                    ) : null}
                    <span className="text-xs font-semibold text-pine-deep">{preferred.retailer}</span>
                  </div>
                ) : null}
                {savings != null ? (
                  <>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ok">
                      On sale today
                    </p>
                    <p className="font-display text-3xl text-pine-deep">{formatUsd(lowest)}</p>
                    <p className="text-sm text-muted">
                      <span className="line-through decoration-pine/40">
                        Was {formatUsd(product.originalPrice)}
                      </span>
                    </p>
                    <p className="mt-1 text-sm font-semibold text-ok">
                      Save about {formatUsd(savings)}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-xs uppercase tracking-wide text-muted">Today&apos;s price</p>
                    <p className="font-display text-3xl text-pine-deep">
                      {formatUsd(lowest ?? product.originalPrice)}
                    </p>
                    {product.originalPrice != null &&
                    lowest != null &&
                    product.originalPrice !== lowest ? (
                      <p className="text-sm text-muted">
                        Listed {formatUsd(product.originalPrice)}
                      </p>
                    ) : null}
                  </>
                )}
              </div>
              {preferred ? (
                <a
                  href={preferred.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-festive-pink px-5 py-2.5 text-sm font-semibold !text-white transition hover:bg-cranberry"
                >
                  {logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={logoUrl}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 rounded-sm bg-white object-contain"
                    />
                  ) : null}
                  <span className="text-white">View at {preferred.retailer}</span>
                  <ExternalLink className="h-4 w-4 text-white" aria-hidden />
                </a>
              ) : null}
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-sm text-muted">
                  {preferred ? (
                    <>
                      Best observed at{" "}
                      <span className="font-semibold text-ink">{preferred.retailer}</span>
                      {" · "}
                      {newOffers.length} retailer{" "}
                      {newOffers.length === 1 ? "offer" : "offers"}
                    </>
                  ) : (
                    "No retailer offers saved yet"
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setShowCompare((open) => !open)}
                  aria-expanded={showCompare}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-snow px-4 py-2.5 text-sm font-semibold text-pine-deep"
                >
                  Compare Prices
                  <ChevronDown
                    className={`h-4 w-4 transition ${showCompare ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                </button>
              </div>

              {showCompare ? (
                <div className="overflow-hidden rounded-2xl border border-border bg-ivory">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-border text-xs uppercase tracking-wide text-muted">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Retailer</th>
                        <th className="px-4 py-3 font-semibold">Price</th>
                        <th className="px-4 py-3 font-semibold">Shipping</th>
                        <th className="px-4 py-3 font-semibold">Link</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortOffersByPrice(
                        product.offers.filter(isQualifyingNewOffer),
                      ).map((offer) => {
                        const offerLogo = retailerLogoUrl({
                          url: offer.url,
                          retailer: offer.retailer,
                        });
                        return (
                          <tr key={offer.id} className="border-b border-border/70 last:border-0">
                            <td className="px-4 py-3 font-medium text-ink">
                              <a
                                href={offer.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-ink underline-offset-2 hover:text-cranberry hover:underline"
                              >
                                {offerLogo ? (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img
                                    src={offerLogo}
                                    alt=""
                                    width={16}
                                    height={16}
                                    className="h-4 w-4 rounded-sm bg-white object-contain"
                                  />
                                ) : null}
                                {offer.retailer}
                              </a>
                              <div className="text-xs font-normal text-muted">
                                {offer.matchConfidence} match · {offer.condition}
                              </div>
                            </td>
                            <td className="px-4 py-3">{formatUsd(offer.price)}</td>
                            <td className="px-4 py-3">
                              {offer.shipping == null ? "Unknown" : formatUsd(offer.shipping)}
                            </td>
                            <td className="px-4 py-3">
                              <a
                                href={offer.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-cranberry underline-offset-2 hover:underline"
                              >
                                Buy
                              </a>
                            </td>
                          </tr>
                        );
                      })}
                      {product.offers.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="px-4 py-6 text-muted">
                            No comparison offers available yet.
                          </td>
                        </tr>
                      ) : null}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </div>

            <div className="rounded-2xl border border-border bg-ivory/70 p-4">
              {isReserved ? (
                <div className="flex flex-col gap-2">
                  <div className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-pine-soft px-4 py-3 text-sm font-semibold text-pine">
                    <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden />
                    Reserved{product.reservedByName ? ` by ${product.reservedByName}` : ""}
                  </div>
                  <p className="text-xs text-muted">
                    Reserved {formatChecked(product.reservedAt ?? null)}. This gift is claimed —
                    only the family can release it.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <div>
                    <p className="inline-flex items-center gap-2 text-sm font-semibold text-pine-deep">
                      <Gift className="h-4 w-4 text-pine" aria-hidden />
                      Reserve gift
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      First name only — so others know this gift is covered.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      maxLength={24}
                      autoComplete="given-name"
                      placeholder="First name"
                      value={reserveName}
                      onChange={(e) => setReserveName(toFirstName(e.target.value))}
                      className="min-w-0 flex-1 rounded-full border border-border bg-snow px-4 py-2 text-sm"
                    />
                    <button
                      type="button"
                      disabled={reserving || !reserveName}
                      onClick={() => onReserve(toFirstName(reserveName))}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-pine px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white disabled:opacity-50"
                    >
                      <Gift className="h-4 w-4" aria-hidden />
                      {reserving ? "Saving…" : "Reserve gift"}
                    </button>
                  </div>
                </div>
              )}
              {reserveError ? <p className="mt-2 text-sm text-danger">{reserveError}</p> : null}
            </div>

            <p className="text-xs text-muted">Last checked: {formatChecked(product.lastCheckedAt)}</p>
          </div>
        </div>
      </div>
    </div>
    {imageOpen && canZoom ? (
      <ImageLightbox
        src={imageSrc}
        alt={product.name}
        onClose={() => setImageOpen(false)}
      />
    ) : null}
    </>,
    document.body,
  );
}
