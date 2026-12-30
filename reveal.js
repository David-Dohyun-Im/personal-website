// Fade the page in word by word, in reading order. Without JS, or with reduced motion, the text is simply there.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const SWEEP = 800, main = document.querySelector('main');
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (n.data.trim() && !n.parentElement.closest('nav, .fail, .posts, .sign')) nodes.push(n);
  }
  const total = nodes.reduce((sum, n) => sum + n.data.length, 0);
  let seen = 0;
  for (const n of nodes) {
    const parts = n.data.split(/(\s+)/).map(t => {
      const at = seen;
      seen += t.length;
      if (!t.trim()) return t;
      const w = document.createElement('span');
      w.className = 'in word';
      w.textContent = t;
      w.style.animationDelay = Math.round(at / total * SWEEP) + 'ms';
      return w;
    });
    n.replaceWith(...parts);
  }
  const later = (sel, start, gap) => main.querySelectorAll(sel).forEach((el, i) => {
    el.classList.add('in');
    el.style.animationDelay = start + i * gap + 'ms';
  });
  later('nav a', 300, 80);
  later('.fail, .posts, .sign', SWEEP + 100, 0);
}
