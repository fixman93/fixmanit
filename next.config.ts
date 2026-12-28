import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content Security Policy.
 *
 * Pages are statically prerendered, so a per-request nonce is not possible without
 * opting every page into dynamic rendering. Inline scripts are therefore allowed, but
 * all other vectors (framing, plugins, base-uri hijacking, foreign form targets,
 * unknown script origins) are locked down.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.public.blob.vercel-storage.com https://www.googletagmanager.com https://*.google-analytics.com",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws: wss:" : ""} https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com`,
  "frame-src https://www.googletagmanager.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  reactStrictMode: true,
  // Mongoose and sanitize-html are Node-only server dependencies.
  serverExternalPackages: ["mongoose", "sanitize-html"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Common legacy / convenience URLs → canonical locations (301).
      { source: "/home", destination: "/en", statusCode: 301 },
      { source: "/:locale(en|sl)/home", destination: "/:locale", statusCode: 301 },
      { source: "/privacy", destination: "/en/privacy-policy", statusCode: 301 },
      { source: "/terms", destination: "/en/terms-and-conditions", statusCode: 301 },
      {
        source: "/:locale(en|sl)/privacy",
        destination: "/:locale/privacy-policy",
        statusCode: 301,
      },
      {
        source: "/:locale(en|sl)/terms",
        destination: "/:locale/terms-and-conditions",
        statusCode: 301,
      },
      { source: "/rss.xml", destination: "/en/blog/feed.xml", statusCode: 301 },
      { source: "/feed", destination: "/en/blog/feed.xml", statusCode: 301 },
      { source: "/:locale(en|sl)/blog/page/1", destination: "/:locale/blog", statusCode: 301 },
    ];
  },
};

export default nextConfig;
