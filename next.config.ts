import type { NextConfig } from "next";

const isStaticExport = process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? {
        output: "export" as const,
        images: { unoptimized: true },
        trailingSlash: true,
        // Isolate from a possibly root-owned `.next` left by `sudo next dev`.
        distDir: ".next-static",
        // Skip stale `.next/dev` route validators left by `next dev` after
        // admin/API routes are stashed for the static export.
        typescript: { tsconfigPath: "tsconfig.static.json" },
      }
    : {
        images: { unoptimized: true },
        // Avoid root-owned `.next` lock from prior `sudo next dev`.
        ...(process.env.NEXT_DEV_DIST_DIR
          ? { distDir: process.env.NEXT_DEV_DIST_DIR }
          : {}),
      }),
  // Phone/laptop on the same Wi-Fi loads dev assets from the LAN address.
  allowedDevOrigins: ["127.0.0.1", "192.168.*.*", "10.*.*.*"],
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
