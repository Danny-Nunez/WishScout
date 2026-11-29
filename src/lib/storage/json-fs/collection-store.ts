import { access, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import type { z } from "zod";
import { atomicWriteFile } from "@/lib/storage/atomic-write";
import { withCollectionLock } from "@/lib/storage/json-fs/locks";
import {
  collectionPath,
  type CollectionName,
} from "@/lib/storage/json-fs/paths";
import { COLLECTIONS_SCHEMA_VERSION, nowIso } from "@/lib/schemas/collections";

async function exists(filePath: string): Promise<boolean> {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

export type CollectionDocument<TItem> = {
  schemaVersion: typeof COLLECTIONS_SCHEMA_VERSION;
  updatedAt: string;
  items: TItem[];
};

export async function readCollectionFile<TSchema extends z.ZodType>(
  name: CollectionName,
  schema: TSchema,
  emptyItems: z.infer<TSchema> extends { items: infer I }
    ? I extends unknown[]
      ? I
      : never
    : never,
): Promise<z.infer<TSchema>> {
  const filePath = collectionPath(name);
  await mkdir(path.dirname(filePath), { recursive: true });

  if (!(await exists(filePath))) {
    const empty = {
      schemaVersion: COLLECTIONS_SCHEMA_VERSION,
      updatedAt: nowIso(),
      items: emptyItems,
    };
    const validated = schema.parse(empty);
    await atomicWriteFile(filePath, `${JSON.stringify(validated, null, 2)}\n`);
    return validated;
  }

  const raw = await readFile(filePath, "utf8");
  return schema.parse(JSON.parse(raw));
}

export async function writeCollectionFile<TItem>(
  name: CollectionName,
  schema: z.ZodType<CollectionDocument<TItem>>,
  doc: CollectionDocument<TItem>,
): Promise<CollectionDocument<TItem>> {
  return withCollectionLock(name, async () => {
    const validated = schema.parse({
      schemaVersion: COLLECTIONS_SCHEMA_VERSION,
      updatedAt: nowIso(),
      items: doc.items,
    });
    const filePath = collectionPath(name);
    await mkdir(path.dirname(filePath), { recursive: true });
    await atomicWriteFile(filePath, `${JSON.stringify(validated, null, 2)}\n`);
    return validated;
  });
}

export async function updateCollectionItems<
  TItem extends { id: string },
  TSchema extends z.ZodType<{
    schemaVersion: typeof COLLECTIONS_SCHEMA_VERSION;
    updatedAt: string;
    items: TItem[];
  }>,
>(
  name: CollectionName,
  schema: TSchema,
  updater: (items: TItem[]) => TItem[],
): Promise<TItem[]> {
  return withCollectionLock(name, async () => {
    const filePath = collectionPath(name);
    await mkdir(path.dirname(filePath), { recursive: true });

    let currentItems: TItem[] = [];
    if (await exists(filePath)) {
      const raw = await readFile(filePath, "utf8");
      const parsed = schema.parse(JSON.parse(raw));
      currentItems = parsed.items as TItem[];
    }

    const nextItems = updater(currentItems);
    const validated = schema.parse({
      schemaVersion: COLLECTIONS_SCHEMA_VERSION,
      updatedAt: nowIso(),
      items: nextItems,
    });
    await atomicWriteFile(filePath, `${JSON.stringify(validated, null, 2)}\n`);
    return validated.items as TItem[];
  });
}
