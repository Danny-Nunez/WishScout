import type { z } from "zod";
import type { Repository } from "@/lib/repositories/types";
import {
  readCollectionFile,
  updateCollectionItems,
  writeCollectionFile,
} from "@/lib/storage/json-fs/collection-store";
import type { CollectionName } from "@/lib/storage/json-fs/paths";
import { COLLECTIONS_SCHEMA_VERSION, nowIso } from "@/lib/schemas/collections";

type CollectionDoc<TItem> = {
  schemaVersion: typeof COLLECTIONS_SCHEMA_VERSION;
  updatedAt: string;
  items: TItem[];
};

export function createJsonRepository<TItem extends { id: string }>(options: {
  name: CollectionName;
  schema: z.ZodType<CollectionDoc<TItem>>;
}): Repository<TItem> {
  const { name, schema } = options;

  return {
    async list() {
      const doc = await readCollectionFile(name, schema, [] as TItem[]);
      return doc.items;
    },

    async getById(id) {
      const items = await this.list();
      return items.find((item) => item.id === id) ?? null;
    },

    async upsert(record: TItem): Promise<TItem> {
      const items = await updateCollectionItems(name, schema, (current) => {
        const index = current.findIndex((item) => item.id === record.id);
        if (index >= 0) {
          const next = [...current];
          next[index] = record;
          return next;
        }
        return [...current, record];
      });
      const saved = items.find((item) => item.id === record.id);
      return (saved ?? record) as TItem;
    },

    async delete(id) {
      let removed = false;
      await updateCollectionItems(name, schema, (current) => {
        const next = current.filter((item) => {
          if (item.id === id) {
            removed = true;
            return false;
          }
          return true;
        });
        return next;
      });
      return removed;
    },

    async replaceAll(records: TItem[]): Promise<TItem[]> {
      const doc = await writeCollectionFile(name, schema as z.ZodType<{
        schemaVersion: typeof COLLECTIONS_SCHEMA_VERSION;
        updatedAt: string;
        items: TItem[];
      }>, {
        schemaVersion: COLLECTIONS_SCHEMA_VERSION,
        updatedAt: nowIso(),
        items: records,
      });
      return doc.items;
    },
  };
}
