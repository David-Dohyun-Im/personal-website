import Link from 'next/link';
import Page from '@/components/Page';
import { longDate, posts, read } from '@/lib/content';
import { ELSEWHERE } from '@/lib/links';
import { render, type Stop } from '@/lib/markdown';

export default function Home() {
  const list = posts(); // the blog appears under the letter once there is a published post
  const { body, stops, scenes } = render(read('home.md'));
  const all: Stop[] = list.length ? [...stops, ['Blog', 'blog']] : stops;
  return (
    <Page path="/" stops={all} scenes={scenes}>
      <div className={list.length ? 'letter' : undefined}>{body}</div>
      {list.length > 0 && <section className="late">
        <h2 id="blog">Blog</h2>
        <ul className="posts">
          {list.map(p => (
            <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.title}</Link><time dateTime={p.date}>{longDate(p.date)}</time></li>
          ))}
        </ul>
      </section>}
      <section className="late find">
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
