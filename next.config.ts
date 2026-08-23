import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Development and production builds must never write into the same folder.
  // This keeps the local preview alive while `npm run build` verifies releases.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
};

export default nextConfig;
