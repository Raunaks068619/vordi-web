import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // emit /path/index.html so it serves cleanly from any static host
  trailingSlash: true,
  // this folder is the workspace root (multiple lockfiles exist above it)
  turbopack: { root: __dirname },
};

export default nextConfig;
