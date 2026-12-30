import { readFileSync, writeFileSync, mkdirSync, readdirSync, cpSync, rmSync, existsSync } from 'node:fs';

const SITE = { name: 'David Im', title: 'David Im' };
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

const attr = s => esc(s).replace(/"/g,'&quot;');
const longDate = d => /^\d{4}-\d{2}-\d{2}$/.test(d) ? new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) : esc(d);

const layout = ({ title, body }) => `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="David Im — founder of Sume.">
${fontPreloads}
<link rel="stylesheet" href="/style.css">
</head><body><main>
${body}
<footer>© ${new Date().getFullYear()} David Im</footer>
</main></body></html>`;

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
// Suisse Int'l (Swiss Typefaces) is licensed: never commit the font files to this public repo.
// The Latin WOFF2 subsets live in Vercel env vars (base64) and are written at build time.
let fontPreloads = '';
for (const [env, file] of [['FONT_SUISSE_REGULAR', 'suisse-regular.woff2'], ['FONT_SUISSE_MEDIUM', 'suisse-medium.woff2']]) {
  if (!process.env[env]) { console.warn(`${env} is not set: falling back to system fonts`); continue; }
  mkdirSync('dist/fonts', { recursive: true });
  writeFileSync('dist/fonts/' + file, Buffer.from(process.env[env], 'base64'));
  fontPreloads += `<link rel="preload" href="/fonts/${file}" as="font" type="font/woff2" crossorigin>`;
}
if (existsSync('images')) cpSync('images', 'dist/images', { recursive: true });

// home
write('dist/index.html', layout({ title: SITE.title, body: `
<h1>David Im</h1>
<p class="lead">I graduated from Korea University and I'm building <a href="https://sume.com">Sume</a>.</p>
<p>I originally set out to become a research scientist, and studied system 2 reasoning. Then I remembered my dream, and started a company.</p>
<p>My dream is the pursuit of truth and eternal life, and to make the people around me happy.</p>
<p>My short-term goal is to grow Sume into a billion-dollar company.</p>
<div class="sections">
<p><a href="/failures">My failures</a></p>
<p><a href="/blog">Blog</a></p>
</div>` }));

// failures
write('dist/failures/index.html', layout({ title: 'My failures — ' + SITE.title, body: readFileSync('failures.html','utf8') + '<p class="back"><a href="/">← David Im</a></p>' }));

// blog
const posts = existsSync('posts') ? readdirSync('posts').filter(f => f.endsWith('.md')).map(f => {
  const raw = readFileSync('posts/' + f, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = {}; (m ? m[1] : '').split('\n').forEach(l => { const i = l.indexOf(':'); if (i>0) meta[l.slice(0,i).trim()] = l.slice(i+1).trim(); });
  return { slug: f.replace(/\.md$/, ''), title: meta.title || f, date: meta.date || '', subtitle: meta.subtitle || '', cover: meta.cover || '', body: md(m ? m[2] : raw) };
}).sort((a,b) => b.date.localeCompare(a.date)) : [];

for (const p of posts) {
  write(`dist/blog/${p.slug}/index.html`, postLayout(p));
}
write('dist/blog/index.html', layout({ title: 'Blog — ' + SITE.title, body: `
<h1>Blog</h1>
<ul class="plain">
${posts.map(p => `<li><a href="/blog/${p.slug}">${esc(p.title)}</a><time>${esc(p.date)}</time></li>`).join('\n')}
</ul>
<p class="back"><a href="/">← David Im</a></p>` }));
console.log(`built: ${posts.length} posts`);
