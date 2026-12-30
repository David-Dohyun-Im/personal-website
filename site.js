// 1. Hovering a name shows its picture beside the text.
const canHover = matchMedia('(hover: hover) and (min-width: 1001px)');
for (const a of document.querySelectorAll('a[data-scene]')) {
  const scene = document.getElementById('scene-' + a.dataset.scene);
  const load = () => { scene.style.backgroundImage ||= `url(/images/scenes/${a.dataset.scene}.webp)`; };
  const show = on => { if (on) load(); scene.classList.toggle('on', on && canHover.matches); };
  a.addEventListener('mouseenter', () => show(true));
  a.addEventListener('mouseleave', () => show(false));
  a.addEventListener('focus', () => show(a.matches(':focus-visible')));
  a.addEventListener('blur', () => show(false));
  // fetch ahead once the page is idle, so the first hover is instant
  if (canHover.matches) addEventListener('load', () => setTimeout(() => { load(); new Image().src = `/images/scenes/${a.dataset.scene}.webp`; }, 600));
}
// 2. The rail follows the section being read.
const marks = [...document.querySelectorAll('nav a[href^="#"]')].map(a => [a, document.getElementById(decodeURIComponent(a.hash.slice(1)))]).filter(([, el]) => el);
if (marks.length) {
  let current, queued = false;
  const follow = () => {
    queued = false;
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const passed = marks.filter(([, el]) => el.getBoundingClientRect().top <= innerHeight * .4);
    const next = (scrollY <= 0 ? marks[0] : atEnd ? marks.at(-1) : passed.at(-1) || marks[0])[0];
    if (next === current) return;
    current?.removeAttribute('aria-current');
    (current = next).setAttribute('aria-current', 'location');
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(follow); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  follow();
}
