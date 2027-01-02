import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  experimental: { turbopackFileSystemCacheForDev: false },
  reactCompiler: true,
};

export default nextConfig;
