import { getBudgetSnapshot } from "@/lib/ai/budget";
import { getRepositories } from "@/lib/repositories";
import { getPrimaryWishlist } from "@/lib/services/wishlist";
import { SettingsPanel } from "@/components/admin/settings/SettingsPanel";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const wishlist = await getPrimaryWishlist();
  const profile = await getRepositories().profiles.getById(wishlist.profileId);
  const budget = await getBudgetSnapshot();
  const recommendationRunsCached = (await getRepositories().recommendations.list()).length;

  return (
    <SettingsPanel
      initial={{
        budget,
        openaiConfigured: Boolean(process.env.OPENAI_API_KEY),
        model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
        recommendationRunsCached,
        wishlist,
        profile,
      }}
    />
  );
}
