import type { NextConfig } from "next";
// KCC_STATIC_EXPORT=1 produces a static export in out/ (used for local
// screenshot verification and any static host). Default is a normal
// Next.js server build, ready for Vercel.
const isExport = process.env.KCC_STATIC_EXPORT === "1";
const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isExport ? { output: "export" as const, images: { unoptimized: true } } : {}),
};
export default nextConfig;
