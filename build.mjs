import { readFileSync, writeFileSync, mkdirSync, readdirSync, cpSync, rmSync, existsSync } from 'node:fs';
import { link, credits } from './places.mjs';

const SITE = { name: 'David Im', title: 'David Im' };
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

const attr = s => esc(s).replace(/"/g,'&quot;');
const longDate = d => /^\d{4}-\d{2}-\d{2}$/.test(d) ? new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) : esc(d);

// main pages read like a letter: one narrow column with a bright opening line, plus a side rail of links.
// The rail always has five links: the page you are on is swapped for the way home.
const PAGES = [['David Im', '/'], ['My failures', '/failures'], ['Blog', '/blog']];
// label, link, icon name, icon path (Simple Icons, CC0)
const ELSEWHERE = [
  ['LinkedIn', 'https://www.linkedin.com/in/dohyun11111m/', 'LinkedIn', 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'],
  ['@davidim', 'https://x.com/davidim', 'X', 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z'],
  ['GitHub', 'https://github.com/David-Dohyun-Im', 'GitHub', 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'],
];
// sections: [label, id] pairs for a long page. They join the rail, which marks the one being read (site.js).
const toc = sections => sections.map(([t, id]) => `<a href="#${id}"><span>${t}</span></a>`).join('\n');
const layout = ({ title, path, body: raw, sections = [] }) => {
  const { html: body, scenes } = link(raw);
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="David Im — founder of Sume.">
${fontPreloads}
<link rel="stylesheet" href="/style.css">
</head><body${path === '/' ? '' : ' class="long"'}>
<main>
${body}
${scenes}
<nav aria-label="Links">
${PAGES.filter(([, href]) => href !== path).map(([t, href]) => `<a href="${href}"><span>${t}</span></a>`).join('\n')}
${ELSEWHERE.map(([t, href]) => `<a href="${href}" target="_blank" rel="noopener"><span>${t}</span></a>`).join('\n')}
${sections.length ? `<div class="toc">\n${toc(sections)}\n</div>` : ''}
</nav>
</main>
<script src="/reveal.js"></script>
<script src="/site.js"></script>
</body></html>`;
};

// blog posts have their own look: centered header, optional subtitle and cover, wide reading column
const postLayout = p => `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)} — ${SITE.title}</title>
<meta name="description" content="${attr(p.subtitle || p.title)}">
${fontPreloads}
<link rel="stylesheet" href="/post.css">
</head><body>
<div class="top"><a href="/blog">← Blog</a></div>
${p.sections.length > 1 ? `<nav aria-label="Contents">\n${toc(p.sections)}\n</nav>` : ''}
<main><article>
<header>
<h1>${esc(p.title)}</h1>
${p.subtitle ? `<p class="subtitle">${esc(p.subtitle)}</p>\n` : ''}${p.cover ? `<img class="cover" src="${attr(p.cover)}" alt="">\n` : ''}<p class="meta"><span>${SITE.name}</span><i>·</i><time datetime="${attr(p.date)}">${longDate(p.date)}</time></p>
</header>
<div class="prose">
${p.body}
</div>
</article></main>
<footer>© ${new Date().getFullYear()} David Im</footer>
<script src="/site.js"></script>
</body></html>`;

const write = (p, html) => { mkdirSync(p.split('/').slice(0,-1).join('/') || '.', { recursive: true }); writeFileSync(p, html); };

// minimal markdown: ## and ### headings, > quotes, - lists, blank-line paragraphs, ![alt](src), [text](url), **bold**, *em*
const inline = s => esc(s)
  .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1">')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*/g, '<em>$1</em>');
const md = src => src.trim().split(/\n{2,}/).map(b => {
  if (b.startsWith('## ')) return `<h2>${inline(b.slice(3))}</h2>`;
  if (b.startsWith('### ')) return `<h3>${inline(b.slice(4))}</h3>`;
  if (b.startsWith('> ')) return `<blockquote><p>${inline(b.replace(/^> ?/gm,'')).replace(/\n/g,'<br>')}</p></blockquote>`;
  if (b.split('\n').every(l => l.startsWith('- '))) return `<ul>${b.split('\n').map(l => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
  return `<p>${inline(b).replace(/\n/g,'<br>')}</p>`;
}).join('\n');

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
cpSync('style.css', 'dist/style.css');
cpSync('post.css', 'dist/post.css');
cpSync('reveal.js', 'dist/reveal.js');
cpSync('site.js', 'dist/site.js');
// ABC Diatype (Dinamo) is licensed: never commit the font files to this public repo.
// The Latin WOFF2 subsets live in Vercel env vars (base64) and are written at build time.
let fontPreloads = '';
for (const [env, file] of [['FONT_DIATYPE_REGULAR', 'diatype-regular.woff2'], ['FONT_DIATYPE_MEDIUM', 'diatype-medium.woff2']]) {
  if (!process.env[env]) { console.warn(`${env} is not set: falling back to system fonts`); continue; }
  mkdirSync('dist/fonts', { recursive: true });
  writeFileSync('dist/fonts/' + file, Buffer.from(process.env[env], 'base64'));
  fontPreloads += `<link rel="preload" href="/fonts/${file}" as="font" type="font/woff2" crossorigin>`;
}
if (existsSync('images')) cpSync('images', 'dist/images', { recursive: true });
write('dist/images/scenes/credits.txt', credits());

// home
write('dist/index.html', layout({ title: SITE.title, path: '/', body: `<p><strong>I graduated from {{Korea University}} and I'm building {{Sume}}.</strong> I originally set out to become a research scientist, and studied system 2 reasoning. Then I remembered my dream, and started a company.</p>
<p>My dream is the pursuit of truth and eternal life, and to make the people around me happy.</p>
<p>My short-term goal is to grow {{Sume}} into a billion-dollar company.</p>
<section class="find">
<h2>Find me in</h2>
<div>
${ELSEWHERE.map(([, href, name, d]) => `<a href="${href}" target="_blank" rel="noopener" aria-label="${name}"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg></a>`).join('\n')}
</div>
</section>` }));

// failures: every <h2> becomes a stop on the rail
const slug = t => t.toLowerCase().replace(/&amp;/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
const withIds = (html, sections) => html.replace(/<h2>(.*?)<\/h2>/g, (_, t) => { const id = slug(t.replace(/<[^>]+>/g, '')); sections.push([t.replace(/<[^>]+>/g, ''), id]); return `<h2 id="${id}">${t}</h2>`; });
const stages = [];
const failures = withIds(readFileSync('failures.html', 'utf8'), stages);
write('dist/failures/index.html', layout({ title: 'My failures — ' + SITE.title, path: '/failures', sections: stages, body: `<h1>My failures.</h1> <p class="intro">People only brag about their successes. I believe my failures are what made me. So here they are, listed.</p>
` + failures }));

// blog
const posts = existsSync('posts') ? readdirSync('posts').filter(f => f.endsWith('.md')).map(f => {
  const raw = readFileSync('posts/' + f, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = {}; (m ? m[1] : '').split('\n').forEach(l => { const i = l.indexOf(':'); if (i>0) meta[l.slice(0,i).trim()] = l.slice(i+1).trim(); });
  const sections = [];
  return { sections, slug: f.replace(/\.md$/, ''), title: meta.title || f, date: meta.date || '', subtitle: meta.subtitle || '', cover: meta.cover || '', body: withIds(md(m ? m[2] : raw), sections) };
}).sort((a,b) => b.date.localeCompare(a.date)) : [];

for (const p of posts) {
  write(`dist/blog/${p.slug}/index.html`, postLayout(p));
}
// the list gets one stop per year, once there is more than one year
const years = [...new Set(posts.map(p => p.date.slice(0, 4)))];
const firstOf = new Map(years.map(y => [posts.find(p => p.date.startsWith(y)), y]));
write('dist/blog/index.html', layout({ title: 'Blog — ' + SITE.title, path: '/blog', sections: years.length > 1 ? years.map(y => [y, 'year-' + y]) : [], body: `<h1>Blog.</h1> <p class="intro">The things I build, the things I fail at, and what I learn from them.</p>
<ul class="posts">
${posts.map(p => `<li${firstOf.has(p) ? ` id="year-${firstOf.get(p)}"` : ''}><a href="/blog/${p.slug}">${esc(p.title)}</a><time datetime="${attr(p.date)}">${longDate(p.date)}</time></li>`).join('\n')}
</ul>` }));
console.log(`built: ${posts.length} posts`);
