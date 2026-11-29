import { Loader2 } from "lucide-react";

export default function WishlistLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0b1520] px-6 text-white">
      <div
        className="flex flex-col items-center gap-3 text-center"
        role="status"
        aria-live="polite"
        aria-busy="true"
      >
        <Loader2 className="h-9 w-9 animate-spin text-[#f4d56a]" aria-hidden />
        <p className="font-display text-xl">Loading wishlist…</p>
        <p className="text-sm text-white/70">Pulling gifts and live prices.</p>
      </div>
    </main>
  );
}
