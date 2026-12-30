import type { NextConfig } from 'next';

export default {
  // keep visited and preloaded pages in memory for an hour
  experimental: { staleTimes: { static: 3600 } },
  // the blog list lives on the home page
  redirects: async () => [{ source: '/blog', destination: '/#blog', permanent: false }],
  headers: async () => [
    { source: '/fonts/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    { source: '/images/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
  ],
} satisfies NextConfig;
