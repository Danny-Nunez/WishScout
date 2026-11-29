import { describe, expect, it, beforeEach, afterEach } from "vitest";
import { rm } from "node:fs/promises";
import path from "node:path";
import { getRepositories, resetRepositoriesForTests } from "@/lib/repositories";
import { newId, nowIso } from "@/lib/schemas/collections";

const TEST_DIR = path.join(process.cwd(), "data", "tmp-test", "collections-repos");

describe("JSON repositories", () => {
  beforeEach(async () => {
    process.env.WISHSOUTS_COLLECTIONS_DIR = TEST_DIR;
    resetRepositoriesForTests();
    await rm(TEST_DIR, { recursive: true, force: true });
  });

  afterEach(async () => {
    resetRepositoriesForTests();
    await rm(TEST_DIR, { recursive: true, force: true });
    delete process.env.WISHSOUTS_COLLECTIONS_DIR;
  });

  it("upserts and lists products", async () => {
    const repos = getRepositories();
    const stamp = nowIso();
    const id = newId();
    await repos.products.upsert({
      id,
      name: "Test Toy",
      description: "A toy",
      imageUrl: null,
      category: "Toys",
      brand: null,
      modelNumber: null,
      upc: null,
      originalPrice: 12,
      sourceUrl: null,
      recommendedAgeMin: 5,
      recommendedAgeMax: 9,
      interests: ["play"],
      isDemo: false,
      approved: true,
      lastCheckedAt: null,
      createdAt: stamp,
      updatedAt: stamp,
    });

    const listed = await repos.products.list();
    expect(listed).toHaveLength(1);
    expect(listed[0]?.name).toBe("Test Toy");
    expect(await repos.products.getById(id)).not.toBeNull();
  });

  it("deletes records by id", async () => {
    const repos = getRepositories();
    const stamp = nowIso();
    const id = newId();
    await repos.categories.upsert({
      id,
      name: "Toys",
      description: null,
      createdAt: stamp,
      updatedAt: stamp,
    });
    expect(await repos.categories.delete(id)).toBe(true);
    expect(await repos.categories.list()).toHaveLength(0);
  });
});
