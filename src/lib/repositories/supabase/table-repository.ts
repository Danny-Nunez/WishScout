import type { SupabaseClient } from "@supabase/supabase-js";
import type { Repository } from "@/lib/repositories/types";
import { getSupabaseAdmin } from "@/lib/supabase/client";

type DbRow = Record<string, unknown>;

export function createSupabaseTableRepository<T extends { id: string }>(options: {
  table: string;
  fromDb: (row: DbRow) => T;
  toDb: (record: T) => DbRow;
  client?: SupabaseClient;
}): Repository<T> {
  const client = () => options.client ?? getSupabaseAdmin();

  return {
    async list() {
      const { data, error } = await client().from(options.table).select("*");
      if (error) throw new Error(`[supabase:${options.table}.list] ${error.message}`);
      return (data ?? []).map((row) => options.fromDb(row as DbRow));
    },

    async getById(id) {
      const { data, error } = await client()
        .from(options.table)
        .select("*")
        .eq("id", id)
        .maybeSingle();
      if (error) throw new Error(`[supabase:${options.table}.getById] ${error.message}`);
      return data ? options.fromDb(data as DbRow) : null;
    },

    async upsert(record) {
      const { data, error } = await client()
        .from(options.table)
        .upsert(options.toDb(record), { onConflict: "id" })
        .select("*")
        .single();
      if (error) throw new Error(`[supabase:${options.table}.upsert] ${error.message}`);
      return options.fromDb(data as DbRow);
    },

    async delete(id) {
      const { data, error } = await client()
        .from(options.table)
        .delete()
        .eq("id", id)
        .select("id");
      if (error) throw new Error(`[supabase:${options.table}.delete] ${error.message}`);
      return (data?.length ?? 0) > 0;
    },

    async replaceAll(records) {
      const { error: wipeError } = await client()
        .from(options.table)
        .delete()
        .neq("id", "00000000-0000-0000-0000-000000000000");
      if (wipeError) {
        throw new Error(`[supabase:${options.table}.replaceAll.wipe] ${wipeError.message}`);
      }
      if (records.length === 0) return [];
      const { data, error } = await client()
        .from(options.table)
        .insert(records.map(options.toDb))
        .select("*");
      if (error) throw new Error(`[supabase:${options.table}.replaceAll.insert] ${error.message}`);
      return (data ?? []).map((row) => options.fromDb(row as DbRow));
    },
  };
}
