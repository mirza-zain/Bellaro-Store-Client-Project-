import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentUpgrade: "security",
    agentFeedback: true,
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // WebP only: supported by every modern mobile browser (including older
    // Android WebViews and Instagram/Facebook in-app browsers). AVIF saved a
    // few KB but some mobile decoders failed on it, leaving broken thumbnails.
    formats: ["image/webp"],
    minimumCacheTTL: 31536000,
    contentDispositionType: "inline",
    // Drop the 3840px bucket: no storefront image renders that large and the
    // giant fallback `src` was slow/huge on mobile connections.
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920, 2048],
    imageSizes: [32, 48, 64, 96, 128, 200, 256, 300, 384, 512],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  turbopack: {
    root: path.resolve("."),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
