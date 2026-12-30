import Link from 'next/link';
import Page from '@/components/Page';
import { longDate, posts, read } from '@/lib/content';
import { ELSEWHERE } from '@/lib/links';
import { render, type Stop } from '@/lib/markdown';

export default function Home() {
  const { body, stops, scenes } = render(read('home.md'));
  const all: Stop[] = [...stops, ['Blog', 'blog'], ['Find me in', 'find']];
  return (
    <Page path="/" stops={all} scenes={scenes}>
      {body}
      <section className="late">
        <h2 id="blog">Blog</h2>
        <ul className="posts">
          {posts().map(p => (
            <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.title}</Link><time dateTime={p.date}>{longDate(p.date)}</time></li>
          ))}
        </ul>
      </section>
      <section className="late find">
        <h2 id="find">Find me in</h2>
        <div>
          {ELSEWHERE.map(([, href, name, d]) => (
            <a key={href} href={href} target="_blank" rel="noopener" aria-label={name}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={d} /></svg>
            </a>
          ))}
        </div>
      </section>
    </Page>
  );
}
