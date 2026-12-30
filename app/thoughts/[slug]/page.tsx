import type { Metadata } from 'next';
import Page from '@/components/Page';
import { longDate, posts } from '@/lib/content';
import { render } from '@/lib/markdown';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts().map(({ slug }) => ({ slug }));

const find = async ({ params }: Props) => { const { slug } = await params; return posts().find(p => p.slug === slug)!; };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await find(props);
  return { title: p.title, description: p.subtitle || p.title };
}

export default async function PostPage(props: Props) {
  const p = await find(props);
  const { body, scenes } = render(p.body);
  const lang = /[가-힣]/.test(p.body) ? 'ko' : undefined; // the page itself is English
  return (
    <Page path={`/thoughts/${p.slug}`} back={['Thoughts', '/thoughts']} scenes={scenes}>
      <h1 lang={lang}>{p.title}</h1>
      {p.subtitle && <p className="subtitle">{p.subtitle}</p>}
      <time dateTime={p.date}>{longDate(p.date)}</time>
      {p.tweet && <a className="source" href={p.tweet} target="_blank" rel="noopener">from Twitter</a>}
      {p.cover && <img className="cover" src={p.cover} alt="" />}
      <div className="post" lang={lang}>{body}</div>
    </Page>
  );
}
