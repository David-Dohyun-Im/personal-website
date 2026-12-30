import type { Metadata } from 'next';
import Link from 'next/link';
import Page from '@/components/Page';
import { longDate, posts } from '@/lib/content';

export const metadata: Metadata = { title: 'Thoughts' };

export default function Thoughts() {
  const list = posts();
  return (
    <Page path="/thoughts">
      <h1>Thoughts</h1>
      {list.length ? (
        <ul className="posts">
          {list.map(p => (
            <li key={p.slug}><Link href={`/thoughts/${p.slug}`} lang={/[가-힣]/.test(p.title) ? 'ko' : undefined}>{p.title}</Link><time dateTime={p.date}>{longDate(p.date)}</time></li>
          ))}
        </ul>
      ) : <p>Nothing here yet.</p>}
    </Page>
  );
}
