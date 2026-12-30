import { readFileSync, writeFileSync, mkdirSync, readdirSync, cpSync, rmSync, existsSync } from 'node:fs';

const SITE = { name: 'David Im', title: 'David Im' };
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

const layout = ({ title, body, active }) => `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="David Im — founder of Sume.">
${fontPreloads.join('')}<link rel="stylesheet" href="/style.css">
</head><body><main>
<nav><a href="/" class="${active==='home'?'on':''}">David Im</a><a href="/failures" class="${active==='failures'?'on':''}">My failures</a><a href="/blog" class="${active==='blog'?'on':''}">Blog</a></nav>
${body}
<footer>© ${new Date().getFullYear()} David Im</footer>
</main></body></html>`;

const write = (p, html) => { mkdirSync(p.split('/').slice(0,-1).join('/') || '.', { recursive: true }); writeFileSync(p, html); };

// minimal markdown: ## headings, blank-line paragraphs, [text](url), **bold**, *em*
const inline = s => esc(s)
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*/g, '<em>$1</em>');
const md = src => src.trim().split(/\n{2,}/).map(b => {
  if (b.startsWith('## ')) return `<h2>${inline(b.slice(3))}</h2>`;
  return `<p>${inline(b).replace(/\n/g,'<br>')}</p>`;
}).join('\n');

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
cpSync('style.css', 'dist/style.css');

// ABC Diatype is licensed: the files must never be committed to this public repo.
// The Latin WOFF2 subsets live in Vercel env vars (base64) and are written at build time.
const FONTS = { FONT_DIATYPE_REGULAR: 'diatype-regular.woff2', FONT_DIATYPE_MEDIUM: 'diatype-medium.woff2' };
const fontPreloads = [];
for (const [env, file] of Object.entries(FONTS)) {
  if (!process.env[env]) { console.warn(`${env} is not set: falling back to system fonts`); continue; }
  mkdirSync('dist/fonts', { recursive: true });
  writeFileSync('dist/fonts/' + file, Buffer.from(process.env[env], 'base64'));
  fontPreloads.push(`<link rel="preload" href="/fonts/${file}" as="font" type="font/woff2" crossorigin>`);
}

// home
write('dist/index.html', layout({ title: SITE.title, active: 'home', body: `
<h1>David Im</h1>
<p>I graduated from Korea University and I'm building <a href="https://sume.com">Sume</a>.</p>
<p>I originally set out to become a research scientist, and studied system 2 reasoning. Then I remembered my dream, and started a company.</p>
<p>My dream is the pursuit of truth and eternal life, and to make the people around me happy.</p>
<p>My short-term goal is to grow Sume into a billion-dollar company.</p>
<div class="sections">
<p><a href="/failures">My failures</a></p>
<p><a href="/blog">Blog</a></p>
</div>` }));

// failures
write('dist/failures/index.html', layout({ title: 'My failures — ' + SITE.title, active: 'failures', body: readFileSync('failures.html','utf8') }));

// blog
const posts = existsSync('posts') ? readdirSync('posts').filter(f => f.endsWith('.md')).map(f => {
  const raw = readFileSync('posts/' + f, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = {}; (m ? m[1] : '').split('\n').forEach(l => { const i = l.indexOf(':'); if (i>0) meta[l.slice(0,i).trim()] = l.slice(i+1).trim(); });
  return { slug: f.replace(/\.md$/, ''), title: meta.title || f, date: meta.date || '', body: md(m ? m[2] : raw) };
}).sort((a,b) => b.date.localeCompare(a.date)) : [];

for (const p of posts) {
  write(`dist/blog/${p.slug}/index.html`, layout({ title: `${p.title} — ${SITE.title}`, active: 'blog', body: `
<h1>${esc(p.title)}</h1><p class="sub">${esc(p.date)}</p>
${p.body}
<p class="sub"><a href="/blog">← Blog</a></p>` }));
}
write('dist/blog/index.html', layout({ title: 'Blog — ' + SITE.title, active: 'blog', body: `
<h1>Blog</h1>
<ul class="plain">
${posts.map(p => `<li><a href="/blog/${p.slug}">${esc(p.title)}</a><time>${esc(p.date)}</time></li>`).join('\n')}
</ul>` }));
console.log(`built: ${posts.length} posts`);
