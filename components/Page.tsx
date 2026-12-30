import type { ReactNode } from 'react';
import { posts } from '@/lib/content';
import { PLACES } from '@/lib/places';
import type { Stop } from '@/lib/markdown';
import { ELSEWHERE } from '@/lib/links';
import Rail from './Rail';
import Scenes from './Scenes';

const PAGES = [['David Im', '/'], ['My failures', '/failures'], ...(posts().length ? [['Blog', '/#blog']] : [])];

/** One narrow column of text, the pictures behind it, and the side rail. */
export default function Page({ path, stops, scenes = [], children }: { path: string; stops: Stop[]; scenes?: string[]; children: ReactNode }) {
  const pages = PAGES.filter(([, href]) => href.split('#')[0] !== path);
  return (
    <main>
      {children}
      <Scenes scenes={scenes.map(name => ({ scene: PLACES[name].scene!, credit: PLACES[name].by && `Photo: ${PLACES[name].by}, ${PLACES[name].lic![0]}` }))} />
      <Rail key={path} stops={stops} pages={pages} elsewhere={ELSEWHERE.map(([label, href]) => [label, href])} />
    </main>
  );
}
