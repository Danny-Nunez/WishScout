const WISHLIST_MUSIC_SRC = "/mfcc-let-it-snow-christmas-music-638293.mp3";

let audio: HTMLAudioElement | null = null;
let unlocked = false;
let muted = false;
let finished = false;

function getAudio(): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  if (!audio) {
    audio = new Audio(WISHLIST_MUSIC_SRC);
    audio.loop = false;
    audio.preload = "none";
    audio.autoplay = false;
    audio.volume = 0.55;
    audio.addEventListener("ended", () => {
      finished = true;
    });
  }
  return audio;
}

/** Pause and rewind. Welcome overlay should call this so nothing plays before Enter. */
export function stopWishlistMusic(): void {
  unlocked = false;
  finished = false;
  if (!audio) return;
  audio.pause();
  audio.currentTime = 0;
}

/** User accepted music (welcome Enter / button). Needed for autoplay policies. */
export function unlockWishlistMusic(): void {
  unlocked = true;
}

export function isWishlistMusicMuted(): boolean {
  return muted;
}

export function setWishlistMusicMuted(nextMuted: boolean): void {
  muted = nextMuted;
  const el = getAudio();
  if (!el) return;
  if (nextMuted) {
    el.pause();
    return;
  }
  if (!unlocked || finished) return;
  void el.play().catch(() => {
    // Browser may still block resume outside a gesture.
  });
}

/** Start the Christmas track once after a user gesture. Never loops or restarts. */
export async function playWishlistMusic(): Promise<void> {
  const el = getAudio();
  if (!el || muted || finished) return;
  unlocked = true;
  try {
    if (!el.paused) return;
    await el.play();
  } catch {
    // Autoplay can still fail on some browsers; welcome gesture usually unlocks it.
  }
}

/**
 * Play the Christmas track once from the start (e.g. after reserving a gift).
 * Uses the reserve click as the unlock gesture. Does not loop.
 * Still respects an explicit Mute toggle.
 */
export async function playWishlistMusicOnce(): Promise<void> {
  const el = getAudio();
  if (!el || muted) return;
  unlocked = true;
  finished = false;
  try {
    el.pause();
    el.currentTime = 0;
    await el.play();
  } catch {
    // Browser may still block outside a trusted gesture.
  }
}

/** Keep music going for celebrate moments if it is already mid-play. Never restarts. */
export async function ensureWishlistMusicPlaying(): Promise<void> {
  if (!unlocked || muted || finished) return;
  await playWishlistMusic();
}
