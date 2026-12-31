import { existsSync } from 'node:fs';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/next';
import Opening from '@/components/Opening';
import moments from '@/content/moments.json';
import { posts } from '@/lib/content';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'; // Korean text; loads only the characters a page uses
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://dohyun.im'),
  title: { default: 'David Im', template: '%s — David Im' },
  description: 'David Im — founder of Sume.',
};

const fonts = ['regular', 'medium'].map(w => `/fonts/diatype-${w}.woff2`).filter(f => existsSync('public' + f));

const routes = ['/', '/thoughts', '/moments', '/sume', '/failures', ...posts().slice(0, 12).map(p => `/thoughts/${p.slug}`)];

const images = moments.map(m => `/images/moments/${m.file}`);

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {fonts.map(f => <link key={f} rel="preload" href={f} as="font" type="font/woff2" crossOrigin="anonymous" />)}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('opening')" }} />
      </head>
      <body>
        {children}
        <Opening routes={routes} images={images} />
        <Analytics />
      </body>
    </html>
  );
}
