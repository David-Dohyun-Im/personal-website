import Link from 'next/link';
import type { ReactNode } from 'react';
import { PLACES } from '@/lib/places';
import Rail from './Rail';
import Scenes from './Scenes';

type Props = { path: string; back?: [label: string, href: string]; scenes?: string[]; children: ReactNode };

/** One narrow column of text, the pictures behind it, and the side rail. */
export default function Page({ path, back = ['David Im', '/'], scenes = [], children }: Props) {
  return (
    <>
      <Rail path={path} />
      <main>
        {path !== '/' && <Link className="back" href={back[1]}>← {back[0]}</Link>}
        {children}
        <Scenes scenes={scenes.map(name => ({ scene: PLACES[name].scene!, left: PLACES[name].left, whole: PLACES[name].whole, credit: PLACES[name].by && `Photo: ${PLACES[name].by}, ${PLACES[name].lic![0]}` }))} />
      </main>
    </>
  );
}
