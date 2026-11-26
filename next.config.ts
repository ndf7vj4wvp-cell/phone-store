import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: __dirname,  // Utilisez __dirname et non process.cwd()
  },
};

export default nextConfig;