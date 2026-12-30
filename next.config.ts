import type { NextConfig } from 'next';

export default {
  // keep visited and preloaded pages in memory for an hour
  experimental: { staleTimes: { static: 3600 } },
  redirects: async () => [
    { source: '/thoughts/biggest-mistake-in-product-selection', destination: '/thoughts/the-lie-of-creativity', permanent: false },
    { source: '/blog', destination: '/thoughts', permanent: false },
    { source: '/blog/:slug', destination: '/thoughts/:slug', permanent: false },
  ],
  headers: async () => [
    { source: '/fonts/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    { source: '/images/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
  ],
} satisfies NextConfig;
