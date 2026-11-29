import { getRepositories } from "@/lib/repositories";
import { PricesPanel } from "@/components/admin/prices/PricesPanel";
import { readDailyPriceCheckState } from "@/lib/services/daily-price-check";

export const dynamic = "force-dynamic";

export default async function PricesPage() {
  const [products, offers, history] = await Promise.all([
    getRepositories().products.list(),
    getRepositories().productOffers.list(),
    getRepositories().priceHistory.list(),
  ]);
  const lastRun = await readDailyPriceCheckState();
  const lastAutomaticCheck = lastRun?.finishedAt
    ? new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(lastRun.finishedAt))
    : null;

  return (
    <PricesPanel
      initialProducts={products}
      initialOffers={offers}
      initialHistory={history.sort((a, b) => b.observedAt.localeCompare(a.observedAt))}
      lastAutomaticCheck={lastAutomaticCheck}
    />
  );
}
