import { mkdir, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";

/**
 * Atomically write a file by writing to a temp file in the same directory,
 * then renaming into place.
 */
export async function atomicWriteFile(
  filePath: string,
  contents: string | Buffer,
): Promise<void> {
  const dir = path.dirname(filePath);
  await mkdir(dir, { recursive: true });
  const tempName = `.${path.basename(filePath)}.${randomBytes(8).toString("hex")}.tmp`;
  const tempPath = path.join(dir, tempName);
  try {
    await writeFile(tempPath, contents, { encoding: "utf8" });
    await rename(tempPath, filePath);
  } catch (error) {
    try {
      const { unlink } = await import("node:fs/promises");
      await unlink(tempPath);
    } catch {
      // ignore cleanup failure
    }
    throw error;
  }
}
