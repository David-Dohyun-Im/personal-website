'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

/** A video that plays silently while it is on screen. Hovering (or tapping) brings up a thin seek bar and the sound; a click pauses. */
export default function Clip({ src, poster, width, height, alt }: { src: string; poster: string; width: number; height: number; alt: string }) {
  const video = useRef<HTMLVideoElement>(null), seek = useRef<HTMLInputElement>(null);
  const dragging = useRef(false), touch = useRef(false), timer = useRef(0);
  const [paused, setPaused] = useState(false);
  const [volume, setVolume] = useState(0); // 0 while muted
  const [shown, setShown] = useState(false); // after a tap; a mouse uses :hover

  const fill = (at: number) => { seek.current!.value = String(at); seek.current!.style.setProperty('--at', at * 100 + '%'); };

  useEffect(() => {
    const v = video.current!;
    v.muted = true; // React leaves the attribute out of the HTML
    let frame = requestAnimationFrame(function tick() {
      frame = requestAnimationFrame(tick);
      if (!v.paused && !dragging.current && v.duration) fill(v.currentTime / v.duration);
    });
    let seen = false, resume = !matchMedia('(prefers-reduced-motion:reduce)').matches; // stays paused if the visitor paused it
    if (!resume) setPaused(true);
    const io = new IntersectionObserver(entries => {
      const e = entries.at(-1)!;
      if (e.isIntersecting) { seen = true; if (resume) v.play().catch(() => { if (v.paused) setPaused(true); }); }
      else if (seen) { seen = false; resume = !v.paused; v.pause(); }
    }, { threshold: .25 });
    io.observe(v);
    return () => { io.disconnect(); cancelAnimationFrame(frame); clearTimeout(timer.current); };
  }, []);

  const show = () => { setShown(true); clearTimeout(timer.current); timer.current = window.setTimeout(() => setShown(false), 3000); };
  const toggle = () => {
    if (touch.current && !shown && !paused) return show(); // the first tap only brings up the controls
    const v = video.current!;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  };
  const sound = (level: number) => {
    const v = video.current!;
    if (level) {
      // one video is heard at a time
      document.querySelectorAll<HTMLVideoElement>('.clip video').forEach(other => { if (other !== v) other.muted = true; });
      v.volume = level;
    }
    v.muted = !level;
  };
  const drop = () => { dragging.current = false; };

  return (
    <div className="clip" data-shown={shown || undefined} data-paused={paused || undefined}
      onPointerDown={e => { touch.current = e.pointerType !== 'mouse'; if (touch.current && shown) show(); }}>
      <video ref={video} src={src} poster={poster} width={width} height={height} aria-label={alt} muted loop playsInline preload="metadata"
        onPlay={() => setPaused(false)} onPause={() => setPaused(true)}
        onVolumeChange={e => setVolume(e.currentTarget.muted ? 0 : e.currentTarget.volume)} />
      <button type="button" className="toggle" aria-label={paused ? 'Play' : 'Pause'} onClick={toggle}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19 12z" /></svg>
      </button>
      <div className="controls">
        <input ref={seek} type="range" min="0" max="1" step="any" defaultValue="0" aria-label="Seek"
          onPointerDown={() => { dragging.current = true; }} onPointerUp={drop} onPointerCancel={drop}
          onChange={e => { const at = +e.target.value, v = video.current!; if (v.duration) v.currentTime = at * v.duration; fill(at); }} />
        <div className="sound">
          <input type="range" min="0" max="1" step=".05" value={volume} aria-label="Volume" style={{ '--at': volume * 100 + '%' } as CSSProperties} onChange={e => sound(+e.target.value)} />
          <button type="button" aria-label={volume ? 'Mute' : 'Unmute'} onClick={() => sound(volume ? 0 : video.current!.volume || 1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" /><path className="line" d={volume ? 'M15.5 9.2a4 4 0 0 1 0 5.6M18 6.7a7.5 7.5 0 0 1 0 10.6' : 'm16 9.5 5 5m0-5-5 5'} /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
