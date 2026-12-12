import { NextResponse } from "next/server";
import type { MetadataRoute } from "next";

// `manifest.ts` is only supported at the root of `app/`, so the admin PWA
// manifest is served through a route handler at /admin/manifest.webmanifest.

const manifest: MetadataRoute.Manifest = {
  name: "Bellaro Admin Console",
  short_name: "Bellaro Admin",
  description: "Store Operations & Order Management Console for Bellaro",
  id: "/admin",
  start_url: "/admin",
  scope: "/",
  display: "standalone",
  orientation: "portrait",
  background_color: "#09090b",
  theme_color: "#09090b",
  icons: [
    {
      src: "/icon-192x192.png",
      sizes: "192x192",
      type: "image/png",
      purpose: "any",
    },
    {
      src: "/icon-192x192.png",
      sizes: "192x192",
      type: "image/png",
      purpose: "maskable",
    },
    {
      src: "/icon-512x512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "any",
    },
    {
      src: "/icon-512x512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "maskable",
    },
    {
      src: "/favicon.ico",
      sizes: "any",
      type: "image/x-icon",
    },
  ],
};

export function GET() {
  return NextResponse.json(manifest, {
    headers: {
      "Content-Type": "application/manifest+json",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
