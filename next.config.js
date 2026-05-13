/** @type {import('next').NextConfig} */
const nextConfig = {
  // Performance optimizations
  swcMinify: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 2592000, // 30 days (was 60s)
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  // Enable compression
  compress: true,
  // Optimize CSS
  optimizeFonts: true,
  // Production source maps (disable for faster builds)
  productionBrowserSourceMaps: false,
  // React strict mode for better performance
  reactStrictMode: true,
  // Power optimizations
  poweredByHeader: false,

  // HTTP cache headers — browsers cache assets aggressively
  async headers() {
    return [
      {
        // Next.js static chunks — immutable (content-hashed filenames)
        source: '/_next/static/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        // Public images & fonts
        source: '/(.*\\.(?:jpg|jpeg|png|gif|ico|svg|webp|avif|woff|woff2))',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=2592000' },
        ],
      },
      {
        // Service worker — must NOT be cached so browser gets fresh copy
        source: '/sw.js',
        headers: [
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Service-Worker-Allowed', value: '/' },
        ],
      },
    ]
  },
}

module.exports = nextConfig
