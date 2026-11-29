import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AdminShell } from "@/components/admin/shell/AdminShell";
import { COOKIE_NAME, verifySessionToken } from "@/lib/auth/session";
import { getBudgetSnapshot } from "@/lib/ai/budget";
import { isLocalDev } from "@/lib/security/admin-guard";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "WishScouts Admin (local only)",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isLocalDev()) {
    notFound();
  }

  const jar = await cookies();
  const session = await verifySessionToken(jar.get(COOKIE_NAME)?.value);

  // Login page renders without shell.
  if (!session) {
    return children;
  }

  let budgetLabel: string | undefined;
  try {
    const budget = await getBudgetSnapshot();
    budgetLabel = budget.unlimited
      ? `AI budget unlimited · $${budget.spentUsd.toFixed(4)} used`
      : `AI budget $${budget.remainingUsd.toFixed(4)} left`;
  } catch {
    budgetLabel = undefined;
  }

  return (
    <AdminShell username={session.username} budgetLabel={budgetLabel}>
      {children}
    </AdminShell>
  );
}
