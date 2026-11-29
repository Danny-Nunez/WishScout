#!/usr/bin/env node
/**
 * Production static export:
 * - Temporarily stashes admin UI, API routes, and middleware
 * - Builds with output: 'export'
 * - Restores stashed folders afterward
 */
import { mkdir, rename, access, cp, rm } from "node:fs/promises";
import { spawn } from "node:child_process";
import path from "node:path";

const root = process.cwd();
const stash = path.join(root, ".dev-stash");
const adminSrc = path.join(root, "src", "app", "admin");
const apiSrc = path.join(root, "src", "app", "api");
const middlewareSrc = path.join(root, "src", "middleware.ts");
const adminStash = path.join(stash, "admin");
const apiStash = path.join(stash, "api");
const middlewareStash = path.join(stash, "middleware.ts");

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function stashDevRoutes() {
  await rm(stash, { recursive: true, force: true });
  await mkdir(stash, { recursive: true });
  if (await exists(adminSrc)) await rename(adminSrc, adminStash);
  if (await exists(apiSrc)) await rename(apiSrc, apiStash);
  if (await exists(middlewareSrc)) await rename(middlewareSrc, middlewareStash);
}

async function restoreDevRoutes() {
  if (await exists(adminStash)) await rename(adminStash, adminSrc);
  if (await exists(apiStash)) await rename(apiStash, apiSrc);
  if (await exists(middlewareStash)) await rename(middlewareStash, middlewareSrc);
  await rm(stash, { recursive: true, force: true });
}

function runBuild() {
  return new Promise((resolve, reject) => {
    const child = spawn("npx", ["next", "build"], {
      cwd: root,
      stdio: "inherit",
      env: {
        ...process.env,
        STATIC_EXPORT: "true",
        NODE_ENV: "production",
      },
      shell: process.platform === "win32",
    });
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`next build failed with code ${code}`));
    });
  });
}

function runPublishSnapshots() {
  return new Promise((resolve) => {
    const child = spawn(
      "npx",
      [
        "tsx",
        "-e",
        "import { publishAllPublicWishlists } from './src/lib/services/publish.ts'; publishAllPublicWishlists().then((d)=>console.log('Published', d.length, 'list(s)')).catch((e)=>{console.error(e); process.exit(1);})",
      ],
      {
        cwd: root,
        stdio: "inherit",
        env: process.env,
        shell: process.platform === "win32",
      },
    );
    child.on("exit", (code) => {
      if (code !== 0) {
        console.warn("Snapshot publish failed; using existing data/lists files if present.");
      }
      resolve();
    });
  });
}

async function ensurePublicWishlist() {
  await runPublishSnapshots();

  const destDir = path.join(root, "public", "data");
  await mkdir(destDir, { recursive: true });

  const legacySource = path.join(root, "data", "wishlist.json");
  if (await exists(legacySource)) {
    await cp(legacySource, path.join(destDir, "wishlist.json"));
  }

  for (const folder of ["lists", "wishlists"]) {
    const source = path.join(root, "data", folder);
    const dest = path.join(destDir, folder);
    if (await exists(source)) {
      await mkdir(dest, { recursive: true });
      await cp(source, dest, { recursive: true });
    }
  }
}

/** Remove `.next`, or rename it aside if a prior `sudo next` left root-owned files. */
async function clearNextCache() {
  const nextDir = path.join(root, ".next");
  const staticDir = path.join(root, ".next-static");
  for (const dir of [nextDir, staticDir]) {
    try {
      await rm(dir, { recursive: true, force: true });
    } catch (err) {
      if (!err || err.code !== "EACCES") throw err;
      const bak = `${dir}-root-owned-bak`;
      await rm(bak, { recursive: true, force: true }).catch(() => {});
      try {
        await rename(dir, bak);
        console.warn(
          `Moved unwritable ${path.basename(dir)} → ${path.basename(bak)}. Run: sudo rm -rf ${path.basename(bak)}`,
        );
      } catch (renameErr) {
        throw new Error(
          `Cannot clear ${path.basename(dir)} (permission denied). Run: sudo rm -rf ${path.basename(dir)}`,
          { cause: renameErr },
        );
      }
    }
  }
}

try {
  console.log("Preparing static export (excluding admin + API + middleware)…");
  await ensurePublicWishlist();
  await stashDevRoutes();
  await clearNextCache();
  await runBuild();
  console.log("Static export complete → out/");
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await restoreDevRoutes();
  console.log("Restored local admin, API routes, and middleware.");
}
