"use client";

import { useEffect, useRef, useState } from "react";
import { Gift, Music2, ArrowRight, Sparkles, Loader2 } from "lucide-react";
import { stopWishlistMusic } from "@/lib/ui/wishlist-audio";
import { VillageHeroBackground } from "@/components/public/village-hero/VillageHeroBackground";
import "./WishlistWelcome.css";

interface WishlistWelcomeProps {
  name: string;
  avatarUrl?: string;
  wishlistId: string;
  onEnter: (soundEnabled: boolean) => void;
}

export function wishlistWelcomeStorageKey(wishlistId: string) {
  return `wishscouts-welcome-${wishlistId}`;
}

export default function WishlistWelcome({
  name,
  avatarUrl,
  wishlistId,
  onEnter,
}: WishlistWelcomeProps) {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [enterMode, setEnterMode] = useState<"sound" | "silent" | null>(null);
  const enterButtonRef = useRef<HTMLButtonElement>(null);

  const storageKey = wishlistWelcomeStorageKey(wishlistId);

  useEffect(() => {
    stopWishlistMusic();
    setVisible(true);
  }, [storageKey]);

  useEffect(() => {
    if (!visible || leaving) return;
    stopWishlistMusic();
    enterButtonRef.current?.focus({ preventScroll: true });
  }, [visible, leaving]);

  const enter = (soundEnabled: boolean) => {
    if (leaving) return;

    setEnterMode(soundEnabled ? "sound" : "silent");
    setLeaving(true);

    // Start audio directly from the user's interaction.
    onEnter(soundEnabled);

    sessionStorage.setItem(storageKey, soundEnabled ? "sound" : "muted");

    window.setTimeout(() => {
      setVisible(false);
    }, 700);
  };

  if (!visible) return null;

  return (
    <div className={`wsWelcomeOverlay ${leaving ? "wsWelcomeLeaving" : ""}`}>
      <VillageHeroBackground
        layout="welcome"
        className="wsWelcomeVillage"
      />
      <div className="wsWelcomeDim" />

      <div className="wsWelcomeFrame">
      <div
        className="wsWelcomeInvitation"
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
        aria-busy={leaving}
      >
        <div className="wsWelcomeGoldBorder" />

        <div className="wsWelcomeAvatarContainer">
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt={`${name}'s Christmas portrait`}
              className="wsWelcomeAvatar"
            />
          ) : (
            <Gift size={38} />
          )}

          <span className="wsWelcomeAvatarSparkle">
            <Sparkles size={20} />
          </span>
        </div>

        <div className="wsWelcomeEyebrow">A special Christmas invitation</div>

        <h1 id="welcome-title" className="wsWelcomeTitle">
          Welcome to
          <br />
          {name}&apos;s Christmas
          <br />
          Wishlist
        </h1>

        <div className="wsWelcomeSeparator">
          <span />
          <Sparkles size={15} />
          <span />
        </div>

        <p className="wsWelcomeDescription">
          A little village. A few wishes.
          <br />
          A whole lot of Christmas magic.
        </p>

        <button
          type="button"
          ref={enterButtonRef}
          className="wsWelcomeEnterButton"
          onClick={() => enter(true)}
          disabled={leaving}
          aria-busy={enterMode === "sound"}
        >
          {enterMode === "sound" ? (
            <>
              <Loader2 size={19} className="wsWelcomeLoader" aria-hidden />
              <span>Opening wishlist…</span>
            </>
          ) : (
            <>
              <Music2 size={19} />
              <span>Enter with Christmas music</span>
              <ArrowRight size={18} />
            </>
          )}
        </button>

        <button
          type="button"
          className="wsWelcomeSilentButton"
          onClick={() => enter(false)}
          disabled={leaving}
          aria-busy={enterMode === "silent"}
        >
          {enterMode === "silent" ? (
            <span className="wsWelcomeSilentLoading">
              <Loader2 size={15} className="wsWelcomeLoader" aria-hidden />
              Opening wishlist…
            </span>
          ) : (
            "Enter without music"
          )}
        </button>

        <div className="wsWelcomeBrand">
          <Sparkles size={17} />
          WishScouts
        </div>
      </div>
      </div>
    </div>
  );
}
