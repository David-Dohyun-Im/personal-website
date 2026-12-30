'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

/** Dashes at the left edge: one per section, and the one being read is longer and darker. Opens into labels on hover. */
export default function Rail({ stops, pages, elsewhere }: { stops: string[][]; pages: string[][]; elsewhere: string[][] }) {
  const [at, setAt] = useState(0);
  const pinned = useRef(false); // a clicked stop stays marked until the reader scrolls on their own

  useEffect(() => {
    let frame = 0;
    const follow = () => {
      frame = 0;
      if (pinned.current) return;
      const max = document.documentElement.scrollHeight - innerHeight;
      const progress = max > 0 ? Math.min(Math.max(scrollY / max, 0), 1) : 0;
      // the reading line moves down the window with the page, so every section gets its turn, first to last
      const line = innerHeight * (.2 + .65 * progress);
      let next = 0;
      stops.forEach(([, id], i) => { if (document.getElementById(id)!.getBoundingClientRect().top <= line) next = i; });
      setAt(progress === 0 ? 0 : progress > .995 ? stops.length - 1 : next);
    };
    const queue = () => { frame ||= requestAnimationFrame(follow); };
    const release = () => { pinned.current = false; };
    // arriving at /#blog marks Blog, even when the page is too short to bring it to the top
    const linked = stops.findIndex(([, id]) => '#' + id === location.hash);
    if (linked >= 0) { pinned.current = true; setAt(linked); }
    follow();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    for (const e of ['wheel', 'touchmove', 'keydown', 'pointerdown']) addEventListener(e, release, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
      for (const e of ['wheel', 'touchmove', 'keydown', 'pointerdown']) removeEventListener(e, release);
    };
  }, [stops]);

  return (
    <nav aria-label="Contents and links">
      {stops.length > 1 && (
        <div className="toc">
          {stops.map(([label, id], i) => (
            <a key={id} href={'#' + id} aria-current={i === at ? 'location' : undefined} data-near={Math.abs(i - at) === 1 || undefined}
              onClick={() => { pinned.current = true; setAt(i); }}><span>{label}</span></a>
          ))}
        </div>
      )}
      <div>
        {pages.map(([label, href]) => <Link key={href} href={href}><span>{label}</span></Link>)}
        {elsewhere.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noopener"><span>{label}</span></a>)}
      </div>
    </nav>
  );
}
