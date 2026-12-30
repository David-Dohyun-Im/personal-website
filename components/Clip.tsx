'use client';
import { useEffect, useRef, useState } from 'react';

/** A video that plays silently while it is on screen. Hovering (or tapping) brings up the seek bar and the volume. */
export default function Clip({ src, poster, width, height, alt }: { src: string; poster: string; width: number; height: number; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [controls, setControls] = useState(false);
  useEffect(() => {
    const video = ref.current!;
    video.muted = true; // React leaves the attribute out of the HTML
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return setControls(true);
    let seen = false, resume = true; // stays paused if the visitor paused it
    const io = new IntersectionObserver(entries => {
      const e = entries.at(-1)!;
      if (e.isIntersecting) { seen = true; if (resume) video.play().catch(() => setControls(true)); }
      else if (seen) { seen = false; resume = !video.paused; video.pause(); }
    }, { threshold: .25 });
    io.observe(video);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} src={src} poster={poster} width={width} height={height} aria-label={alt} tabIndex={0}
      muted loop playsInline preload="metadata" controls={controls}
      onPointerEnter={() => setControls(true)} onFocus={() => setControls(true)}
      onPointerLeave={e => { if (e.pointerType === 'mouse') setControls(false); }} />
  );
}
