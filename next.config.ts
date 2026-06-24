import type { NextConfig } from "next";

/**
 * Fully static export so TypeForge can be hosted anywhere with no backend:
 * Cloudflare Pages, GitHub Pages, Netlify, or any static file host.
 *
 * For GitHub Pages *project* sites (served from /<repo>), set the env var
 * NEXT_PUBLIC_BASE_PATH=/typeforge before building. Leave it empty for
 * Cloudflare Pages / custom domains / user sites.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  // Emit each route as a directory with index.html so static hosts (GitHub
  // Pages) resolve both /practice/x and /practice/x/ without 404s.
  trailingSlash: true,
  images: { unoptimized: true },
  // Monaco loads its workers from a CDN at runtime; nothing server-only here.
  reactStrictMode: true,
};

export default nextConfig;
