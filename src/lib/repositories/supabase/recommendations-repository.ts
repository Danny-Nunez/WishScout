import type { SupabaseClient } from "@supabase/supabase-js";
import type { RecommendationRun } from "@/lib/schemas/collections";
import type { Repository } from "@/lib/repositories/types";
import { getSupabaseAdmin } from "@/lib/supabase/client";
import {
  recommendationItemFromPayload,
  recommendationItemToDb,
  recommendationRunFromDb,
  recommendationRunToDb,
} from "@/lib/repositories/supabase/mappers";

type DbRow = Record<string, unknown>;

export function createSupabaseRecommendationsRepository(
  client?: SupabaseClient,
): Repository<RecommendationRun> {
  const db = () => client ?? getSupabaseAdmin();

  async function loadItemsForRuns(runIds: string[]) {
    if (runIds.length === 0) return new Map<string, RecommendationRun["items"]>();
    const { data, error } = await db()
      .from("recommendation_items")
      .select("*")
      .in("run_id", runIds)
      .order("sort_order", { ascending: true });
    if (error) {
      throw new Error(`[supabase:recommendation_items.list] ${error.message}`);
    }
    const map = new Map<string, RecommendationRun["items"]>();
    for (const row of data ?? []) {
      const runId = String((row as DbRow).run_id);
      const item = recommendationItemFromPayload(row as DbRow);
      const list = map.get(runId) ?? [];
      list.push(item);
      map.set(runId, list);
    }
    return map;
  }

  return {
    async list() {
      const { data, error } = await db()
        .from("recommendation_runs")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw new Error(`[supabase:recommendation_runs.list] ${error.message}`);
      const rows = (data ?? []) as DbRow[];
      const itemsByRun = await loadItemsForRuns(rows.map((row) => String(row.id)));
      return rows.map((row) =>
        recommendationRunFromDb(row, itemsByRun.get(String(row.id)) ?? []),
      );
    },

    async getById(id) {
      const { data, error } = await db()
        .from("recommendation_runs")
        .select("*")
        .eq("id", id)
        .maybeSingle();
      if (error) throw new Error(`[supabase:recommendation_runs.getById] ${error.message}`);
      if (!data) return null;
      const itemsByRun = await loadItemsForRuns([id]);
      return recommendationRunFromDb(data as DbRow, itemsByRun.get(id) ?? []);
    },

    async upsert(record) {
      const { error: runError } = await db()
        .from("recommendation_runs")
        .upsert(recommendationRunToDb(record), { onConflict: "id" });
      if (runError) {
        throw new Error(`[supabase:recommendation_runs.upsert] ${runError.message}`);
      }

      const uniqueItems: RecommendationRun["items"] = [];
      const seenIds = new Set<string>();
      for (const item of record.items) {
        if (seenIds.has(item.id)) continue;
        seenIds.add(item.id);
        uniqueItems.push(item);
      }

      if (uniqueItems.length > 0) {
        const rows = uniqueItems.map((item, index) =>
          recommendationItemToDb(record.id, item, index),
        );
        const { error: upsertError } = await db()
          .from("recommendation_items")
          .upsert(rows, { onConflict: "id" });
        if (upsertError) {
          throw new Error(`[supabase:recommendation_items.upsert] ${upsertError.message}`);
        }
      }

      let staleQuery = db().from("recommendation_items").delete().eq("run_id", record.id);
      if (uniqueItems.length > 0) {
        staleQuery = staleQuery.not(
          "id",
          "in",
          `(${uniqueItems.map((item) => item.id).join(",")})`,
        );
      }
      const { error: wipeError } = await staleQuery;
      if (wipeError) {
        throw new Error(`[supabase:recommendation_items.wipe] ${wipeError.message}`);
      }

      return (await this.getById(record.id)) ?? record;
    },

    async delete(id) {
      const { data, error } = await db()
        .from("recommendation_runs")
        .delete()
        .eq("id", id)
        .select("id");
      if (error) throw new Error(`[supabase:recommendation_runs.delete] ${error.message}`);
      return (data?.length ?? 0) > 0;
    },

    async replaceAll(records) {
      const { error: wipeItems } = await db()
        .from("recommendation_items")
        .delete()
        .neq("id", "00000000-0000-0000-0000-000000000000");
      if (wipeItems) {
        throw new Error(`[supabase:recommendation_items.replaceAll] ${wipeItems.message}`);
      }
      const { error: wipeRuns } = await db()
        .from("recommendation_runs")
        .delete()
        .neq("id", "00000000-0000-0000-0000-000000000000");
      if (wipeRuns) {
        throw new Error(`[supabase:recommendation_runs.replaceAll] ${wipeRuns.message}`);
      }

      for (const record of records) {
        await this.upsert(record);
      }
      return this.list();
    },
  };
}
