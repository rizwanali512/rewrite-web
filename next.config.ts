import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // This folder is the project root, whatever lockfiles exist above it.
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
