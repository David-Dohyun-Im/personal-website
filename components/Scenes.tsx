'use client';
import { useEffect, useState } from 'react';

/** The picture for each linked name, faded in beside the text while the name is hovered or focused. */
export default function Scenes({ scenes }: { scenes: { scene: string; left?: boolean; whole?: boolean; credit?: string }[] }) {
  const [on, setOn] = useState<string>();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canHover = matchMedia('(hover: hover) and (min-width: 1001px)');
    // fetch once the page has settled, so the first hover is instant
    const timer = setTimeout(() => {
      if (!canHover.matches) return;
      setReady(true);
      for (const { scene } of scenes) new Image().src = `/images/scenes/${scene}.webp`;
    }, 600);
    const nameOf = (e: Event) => (e.target as Element).closest?.<HTMLElement>('[data-scene]')?.dataset.scene;
    const enter = (e: Event) => {
      if (!canHover.matches) return; // checked each time, since the window can be resized
      if (nameOf(e) && (e.type !== 'focusin' || (e.target as Element).matches(':focus-visible'))) setReady(true);
      setOn(nameOf(e));
    };
    const leave = () => setOn(undefined);
    document.addEventListener('mouseover', enter);
    document.addEventListener('focusin', enter);
    document.addEventListener('focusout', leave);
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('mouseover', enter);
      document.removeEventListener('focusin', enter);
      document.removeEventListener('focusout', leave);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, [scenes]);

  return scenes.map(({ scene, left, whole, credit }) => (
    <div key={scene} className={['scene', left && 'left', whole && 'whole', on === scene && 'on'].filter(Boolean).join(' ')} aria-hidden="true"
      style={ready ? { backgroundImage: `url(/images/scenes/${scene}.webp)` } : undefined}>
      {credit && <small>{credit}</small>}
    </div>
  ));
}
