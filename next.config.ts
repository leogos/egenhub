import type { NextConfig } from "next";
import {
  getLocalizedRedirects,
  getLocalizedRewrites,
} from "./src/i18n/config";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.*.*"],
  cacheComponents: true,
  experimental: {
    globalNotFound: true,
  },
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return getLocalizedRedirects();
  },
  async rewrites() {
    return getLocalizedRewrites();
  },
};

export default nextConfig;
