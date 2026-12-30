import Page from '@/components/Page';
import { read } from '@/lib/content';
import { ELSEWHERE } from '@/lib/links';
import { render } from '@/lib/markdown';

export default function Home() {
  const { body, scenes } = render(read('home.md'));
  return (
    <Page path="/" scenes={scenes}>
      {body}
      <section className="late find">
        {ELSEWHERE.map(([, href, name, d]) => (
          <a key={href} href={href} target="_blank" rel="noopener" aria-label={name}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={d} /></svg>
          </a>
        ))}
      </section>
    </Page>
  );
}
