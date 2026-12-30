import type { Metadata } from 'next';
import Page from '@/components/Page';
import { read } from '@/lib/content';
import { render } from '@/lib/markdown';

export const metadata: Metadata = { title: 'Music' };

export default function Music() {
  const { body, scenes } = render(read('music.md'));
  return (
    <Page path="/music" scenes={scenes}>
      <h1>Music</h1>
      {body.length ? body : <p>Nothing here yet.</p>}
    </Page>
  );
}
