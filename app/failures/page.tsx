import type { Metadata } from 'next';
import Page from '@/components/Page';
import { read } from '@/lib/content';
import { render } from '@/lib/markdown';

export const metadata: Metadata = { title: 'My failures' };

export default function Failures() {
  const { body, stops, scenes } = render(read('failures.md'));
  return <Page path="/failures" stops={stops} scenes={scenes}>{body}</Page>;
}
