import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  // Read by src/lib/profile.ts (years of experience) and src/app/sitemap.ts.
  env: {
    BUILD_DATE: new Date().toISOString(),
  },
};

export default nextConfig;
