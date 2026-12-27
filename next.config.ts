import type { NextConfig } from "next";

// public/app/ guarda la app Flutter compilada para web (scripts/build-app-web.sh).
// Next no sirve index.html de una carpeta por sí solo, de ahí el rewrite.
// index.html y flutter_bootstrap.js se revalidan siempre para que un deploy
// nuevo llegue; el resto lleva hash en el nombre (--web-content-hash).
const APP_ENTRY_NO_CACHE = [
  { key: "Cache-Control", value: "no-cache, must-revalidate" },
];

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  async rewrites() {
    return [{ source: "/app", destination: "/app/index.html" }];
  },
  async headers() {
    return [
      { source: "/app", headers: APP_ENTRY_NO_CACHE },
      { source: "/app/index.html", headers: APP_ENTRY_NO_CACHE },
      { source: "/app/flutter_bootstrap.js", headers: APP_ENTRY_NO_CACHE },
    ];
  },
};

export default nextConfig;
