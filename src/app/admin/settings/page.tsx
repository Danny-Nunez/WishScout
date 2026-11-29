import { getBudgetSnapshot } from "@/lib/ai/budget";
import { getRepositories } from "@/lib/repositories";
import {
  listWishlistsWithProfiles,
  resolveActiveWishlist,
} from "@/lib/services/wishlist";
import { SettingsPanel } from "@/components/admin/settings/SettingsPanel";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const wishlist = await resolveActiveWishlist();
  const profile = await getRepositories().profiles.getById(wishlist.profileId);
  const budget = await getBudgetSnapshot();
  const recommendationRunsCached = (await getRepositories().recommendations.list()).length;
  const lists = await listWishlistsWithProfiles();

  return (
    <SettingsPanel
      initial={{
        budget,
        openaiConfigured: Boolean(process.env.OPENAI_API_KEY),
        model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
        recommendationRunsCached,
        wishlist,
        profile,
        lists,
      }}
    />
  );
}
