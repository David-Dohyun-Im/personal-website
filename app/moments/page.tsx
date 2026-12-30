import type { Metadata } from 'next';
import Page from '@/components/Page';
import { read } from '@/lib/content';
import { render } from '@/lib/markdown';

export const metadata: Metadata = { title: 'Moments' };

export default function Moments() {
  const { body, scenes } = render(read('moments.md'));
  return (
    <Page path="/moments" scenes={scenes}>
      <h1>Moments</h1>
      {body.length ? body : <p>Nothing here yet.</p>}
    </Page>
  );
}
