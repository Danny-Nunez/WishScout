import { describe, expect, it, beforeAll, afterAll } from "vitest";
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { atomicWriteFile } from "@/lib/storage/atomic-write";
import { WishlistDocumentSchema } from "@/lib/schemas/wishlist";

describe("atomic writes + JSON persistence", () => {
  const tmpDir = path.join(process.cwd(), "data", "tmp-test");
  const filePath = path.join(tmpDir, "sample.json");

  beforeAll(async () => {
    await mkdir(tmpDir, { recursive: true });
  });

  afterAll(async () => {
    await rm(tmpDir, { recursive: true, force: true });
  });

  it("writes atomically and keeps valid JSON", async () => {
    const payload = { hello: "world", n: 1 };
    await atomicWriteFile(filePath, `${JSON.stringify(payload, null, 2)}\n`);
    const raw = await readFile(filePath, "utf8");
    expect(JSON.parse(raw)).toEqual(payload);
  });

  it("round-trips wishlist validation after edit", async () => {
    const source = path.join(process.cwd(), "data", "wishlist.json");
    const raw = await readFile(source, "utf8");
    const doc = WishlistDocumentSchema.parse(JSON.parse(raw));
    const next = {
      ...doc,
      profile: { ...doc.profile, welcomeMessage: "Updated welcome for test" },
      lastUpdatedAt: new Date().toISOString(),
    };
    const validated = WishlistDocumentSchema.parse(next);
    const out = path.join(tmpDir, "wishlist-roundtrip.json");
    await writeFile(out, JSON.stringify(validated, null, 2));
    const again = WishlistDocumentSchema.parse(JSON.parse(await readFile(out, "utf8")));
    expect(again.profile.welcomeMessage).toBe("Updated welcome for test");
  });
});
