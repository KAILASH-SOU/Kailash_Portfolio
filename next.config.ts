import type { NextConfig } from "next";

/**
 * Static export → deploys to Vercel, Netlify, Cloudflare Pages or GitHub Pages
 * with zero server config. For a GitHub Pages *project* site
 * (username.github.io/repo), set NEXT_PUBLIC_BASE_PATH=/repo at build time.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
