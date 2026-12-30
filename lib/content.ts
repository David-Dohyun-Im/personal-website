import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = join(process.cwd(), 'content');
export const read = (file: string) => readFileSync(join(dir, file), 'utf8');

export type Post = { slug: string; title: string; date: string; subtitle?: string; cover?: string; body: string };

export const posts = (): Post[] =>
  readdirSync(join(dir, 'posts')).filter(f => f.endsWith('.md')).flatMap(f => {
    const [, head = '', body = ''] = read('posts/' + f).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
    const meta = Object.fromEntries(head.split('\n').filter(l => l.includes(':')).map(l => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]));
    if (meta.draft === 'true') return []; // drafts stay in the repo but off the site
    const slug = f.replace(/\.md$/, '');
    return [{ slug, title: meta.title || slug, date: meta.date || '', subtitle: meta.subtitle, cover: meta.cover, body }];
  }).sort((a, b) => b.date.localeCompare(a.date));

export const longDate = (d: string) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
