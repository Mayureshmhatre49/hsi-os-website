import type { NextConfig } from 'next'

/*
 * CSP is set dynamically per-request in src/middleware.ts (nonce-based in production).
 * Only static non-CSP security headers are defined here.
 */
const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control',       value: 'on' },
  { key: 'X-Frame-Options',              value: 'DENY' },
  { key: 'X-Content-Type-Options',       value: 'nosniff' },
  { key: 'Referrer-Policy',              value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy',           value: 'camera=(), microphone=(), geolocation=(), browsing-topics=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy',   value: 'same-origin-allow-popups' },
  { key: 'Cross-Origin-Resource-Policy', value: 'cross-origin' },
]

const staticCacheHeaders = [
  { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
]

// Files in /public keep stable names (logo.png, favicon.ico…), so they must
// NOT be immutable — a replaced logo would stay stale for a year. 30 days,
// revalidated in the background.
const publicAssetCacheHeaders = [
  { key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' },
]

const legacyPages = [
  'about', 'projects', 'contact', 'insights', 'hsi-os',
  'how-it-works', 'for-homeowners', 'for-developers',
  'alibag-villa-interiors', 'mumbai-luxury-interiors',
  'pune-premium-interiors', 'goa-villa-interiors',
  'bangalore-luxury-interiors', 'nri-home-interior-management',
]

/*
 * Blog posts moved to /insights/<slug> (§3.15). Redirect the old /blog-<slug>
 * and /blog-<slug>.html URLs to the new home. The new slug is the old one with
 * the "blog-" prefix stripped.
 */
const blogSlugs = [
  'alibag-villa-guide', 'alibag-villa-cost', 'alibag-challenges', 'alibag-timeline',
  'nri-remote-management', 'nri-tracking-progress', 'nri-cost-inflation', 'sustainable-luxury',
]

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  generateEtags: true,

  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 2592000,
    remotePatterns: [
      { protocol: 'https', hostname: 'hestiavillas.in' },
      { protocol: 'https', hostname: 'www.hsios.in' },
    ],
  },

  // Next 15 streams <title>, description, canonical and OG tags into <body>
  // for any user agent it doesn't list as "HTML-limited" — including Googlebot.
  // Match every UA so these tags are always in the initial <head>.
  htmlLimitedBots: /.*/,

  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react'],
  },

  eslint: {
    ignoreDuringBuilds: true,
  },

  async headers() {
    // Immutable long-lived caching is only safe for content-hashed filenames,
    // which Next.js produces in production builds. In development, chunk names
    // like /_next/static/chunks/app/layout.js are STABLE, so an immutable
    // 1-year cache makes browsers serve stale JS after every edit — which
    // surfaces as spurious hydration mismatches. Only send it in production.
    const isProd = process.env.NODE_ENV === 'production'

    return [
      { source: '/(.*)', headers: securityHeaders },
      ...(isProd
        ? [
            // Long-lived cache for hashed static assets
            { source: '/_next/static/:path*', headers: staticCacheHeaders },
            // Un-hashed public images and fonts
            { source: '/:file.:ext(jpg|jpeg|png|webp|avif|svg|ico|gif)', headers: publicAssetCacheHeaders },
            { source: '/:file.:ext(woff|woff2|ttf|otf|eot)', headers: publicAssetCacheHeaders },
          ]
        : []),
      { source: '/villa/:dir(img|fonts)/:file*', headers: publicAssetCacheHeaders },
      // Un-hashed files that change when the lead sheet or tracking IDs change
      { source: '/villa', headers: [{ key: 'Cache-Control', value: 'no-cache' }] },
      { source: '/villa/:file(app.js|config.js|style.css|index.html)', headers: [{ key: 'Cache-Control', value: 'no-cache' }] },
    ]
  },

  // Ads landing page: static files in public/villa (see public/villa/config.js).
  async rewrites() {
    return [{ source: '/villa', destination: '/villa/index.html' }]
  },

  async redirects() {
    return [
      // Apex host redirect to www (§Task 1)
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'hsios.in' }],
        destination: 'https://www.hsios.in/:path*',
        permanent: true,
      },
      { source: '/index.html', destination: '/', permanent: true },
      // Platform demo is paused — send /demo to the consultation flow (§3.13).
      { source: '/demo', destination: '/contact', permanent: true },
      // Keyword pages merged into the India-wide execution page; they used to
      // canonicalise there, which Google ignores when the content differs.
      ...['second-home-interior-design', 'turnkey-home-interiors', 'villa-interior-project-management'].map((slug) => ({
        source: `/${slug}`,
        destination: '/luxury-interior-execution-india',
        permanent: true,
      })),
      // Blog posts relocated to /insights/<slug> (§3.15).
      ...blogSlugs.flatMap((slug) => [
        { source: `/blog-${slug}`,      destination: `/insights/${slug}`, permanent: true },
        { source: `/blog-${slug}.html`, destination: `/insights/${slug}`, permanent: true },
      ]),
      ...legacyPages.map((slug) => ({
        source: `/${slug}.html`,
        destination: `/${slug}`,
        permanent: true,
      })),
    ]
  },
}

export default nextConfig
