import type { Metadata } from 'next';
import Page from '@/components/Page';
import { read } from '@/lib/content';
import { render } from '@/lib/markdown';

export const metadata: Metadata = { title: 'Sume' };

export default function Sume() {
  const { body, scenes } = render(read('sume.md'));
  return <Page path="/sume" scenes={scenes}>{body}</Page>;
}
