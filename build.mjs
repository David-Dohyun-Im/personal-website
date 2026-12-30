import { readFileSync, writeFileSync, mkdirSync, readdirSync, cpSync, rmSync, existsSync } from 'node:fs';

const SITE = { name: 'David Im', title: 'David Im' };
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

const layout = ({ title, body, active }) => `<!doctype html>
<html lang="ko"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="David Im — Sume 창업자.">
<link rel="stylesheet" href="/style.css">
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

// home
write('dist/index.html', layout({ title: SITE.title, active: 'home', body: `
<h1>David Im</h1>
<p>고려대를 졸업하고 <a href="https://sume.com">Sume</a>를 창업하고 있다.</p>
<p>원래는 research scientist가 되기 위해 system 2 reasoning을 공부했다. 그러다 내 꿈이 떠올라서 창업을 했다.</p>
<p>내 꿈은 진리의 추구와 영생, 그리고 주변 사람들을 행복하게 하는 것이다.</p>
<p>단기 목표는 Sume를 빌리언 단위의 회사로 성장시키는 것이다.</p>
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
