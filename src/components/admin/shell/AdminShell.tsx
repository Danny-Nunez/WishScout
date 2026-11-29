"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Compass,
  Gift,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  Tags,
} from "lucide-react";
import { ActiveWishlistSwitcher } from "@/components/admin/shell/ActiveWishlistSwitcher";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/discovery", label: "Discovery", icon: Compass },
  { href: "/admin/wishlists", label: "Wishlists", icon: Gift },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/prices", label: "Prices", icon: Tags },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminShell({
  children,
  username,
  budgetLabel,
}: {
  children: React.ReactNode;
  username: string;
  budgetLabel?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#f7f8f7] text-ink">
      <div className="mx-auto flex min-h-screen max-w-7xl">
        <aside className="hidden w-60 shrink-0 border-r border-border bg-white p-4 md:block">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-pine">
            WishScouts Admin
          </p>
          <h1 className="mt-1 font-display text-xl text-pine-deep">Local Portal</h1>
          <nav className="mt-6 space-y-1">
            {NAV.map((item) => {
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                    active
                      ? "bg-pine text-white"
                      : "text-pine-deep hover:bg-pine-soft"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-8 space-y-3 border-t border-border pt-4 text-sm">
            <ActiveWishlistSwitcher />
            <p className="text-muted">Signed in as {username}</p>
            {budgetLabel ? (
              <p className="font-semibold text-pine-deep">{budgetLabel}</p>
            ) : null}
            <Link
              href="/"
              target="_blank"
              className="block rounded-xl border border-border px-3 py-2 font-semibold"
            >
              All public lists
            </Link>
            <button
              type="button"
              onClick={() => void logout()}
              className="flex w-full items-center gap-2 rounded-xl border border-border px-3 py-2 font-semibold"
            >
              <LogOut className="h-4 w-4" />
              Log out
            </button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center justify-between gap-3 border-b border-border bg-white px-4 py-3 md:hidden">
            <p className="font-display text-lg text-pine-deep">WishScouts Admin</p>
            <button type="button" onClick={() => void logout()} className="text-sm font-semibold">
              Log out
            </button>
          </header>
          <nav className="flex gap-2 overflow-x-auto border-b border-border bg-white px-3 py-2 md:hidden">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-full border border-border px-3 py-1 text-xs font-semibold"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <main className="flex-1 p-4 sm:p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
