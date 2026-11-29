import { getRepositories } from "@/lib/repositories";
import { DiscoveryPanel } from "@/components/admin/discovery/DiscoveryPanel";
import { ensureRecommendationRunImages } from "@/lib/ai/resolve-recommendation-images";

export const dynamic = "force-dynamic";

export default async function DiscoveryPage() {
  const runs = (await getRepositories().recommendations.list()).sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
  const latest = runs.slice(0, 2);
  const withImages = await Promise.all(
    latest.map(async (run) => {
      try {
        return await ensureRecommendationRunImages(run);
      } catch {
        return run;
      }
    }),
  );
  return <DiscoveryPanel initialRuns={withImages} />;
}
