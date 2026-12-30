'use client';
import { useEffect, useRef, useState } from 'react';

type Angle = [turn: number, tilt: number]; // degrees

const VIEWS: [name: string, angle: Angle][] = [['앞에서', [0, 0]], ['옆으로 돌아서', [32, 0]], ['위로 올라가서', [0, 38]], ['비스듬히', [45, 35.26]]];

const FACES = [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]];
const rad = (d: number) => d * Math.PI / 180;

/** Turn a point, then tilt it. The third number is how much it faces us. */
function turn([x, y, z]: number[], [a, b]: Angle) {
  const [ca, sa, cb, sb] = [Math.cos(rad(a)), Math.sin(rad(a)), Math.cos(rad(b)), Math.sin(rad(b))];
  const x1 = x * ca + z * sa, z1 = z * ca - x * sa;
  return [x1, y * cb - z1 * sb, y * sb + z1 * cb];
}

const corners = (n: number[]) => {
  const axis = n.findIndex(Boolean), [u, v] = [0, 1, 2].filter(i => i !== axis);
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, q]) => { const c = [...n]; c[u] = p; c[v] = q; return c; });
};

/** The faces of the cube that can be seen from an angle. The more sides show at once, the bluer it gets. */
function Cube({ angle, size }: { angle: Angle; size: number }) {
  const seen = FACES.map(n => ({ n, facing: turn(n, angle)[2] })).filter(f => f.facing > .004);
  const depth = seen.length < 3 ? 0 : Math.min(1, Math.min(...seen.map(f => f.facing)) * Math.sqrt(3));
  const color = `color-mix(in srgb, var(--net) ${Math.round(depth * 100)}%, #a3a3a3)`;
  return seen.map(({ n, facing }) => (
    <polygon key={n.join()} points={corners(n).map(c => { const [x, y] = turn(c, angle); return `${(x * size).toFixed(2)},${(-y * size).toFixed(2)}`; }).join(' ')}
      style={{ stroke: color, fill: color, fillOpacity: +(.05 + .2 * (n[1] ? .15 : n[2] ? .55 : 1) * depth).toFixed(3) }} data-facing={facing.toFixed(2)} />
  ));
}

/** One cube, many flat views of it. Drag it, or pick a view. */
export default function Views() {
  const [angle, setAngle] = useState<Angle>(VIEWS[3][1]);
  const [picked, setPicked] = useState<number | null>(3);
  const frame = useRef(0), from = useRef<{ x: number; y: number; angle: Angle } | null>(null);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function go(i: number) {
    cancelAnimationFrame(frame.current);
    setPicked(i);
    const start = angle, end = VIEWS[i][1], t0 = performance.now(), ms = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 900;
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, now - t0) / ms), k = 1 - (1 - t) ** 4;
      setAngle([start[0] + (end[0] - start[0]) * k, start[1] + (end[1] - start[1]) * k]);
      if (t < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }

  return (
    <figure className="draw views">
      <svg viewBox="-130 -100 260 200" role="img" aria-label="여러 방향에서 본 정육면체. 비스듬히 볼 때 입체라는 것이 가장 잘 드러난다"
        onPointerDown={e => { cancelAnimationFrame(frame.current); e.currentTarget.setPointerCapture(e.pointerId); from.current = { x: e.clientX, y: e.clientY, angle }; }}
        onPointerMove={e => {
          if (!from.current) return;
          const { x, y, angle: [a, b] } = from.current;
          setPicked(null);
          setAngle([Math.max(-85, Math.min(85, a + (e.clientX - x) * .5)), Math.max(-85, Math.min(85, b + (e.clientY - y) * .5))]);
        }}
        onPointerUp={() => { from.current = null; }} onPointerCancel={() => { from.current = null; }}>
        <Cube angle={angle} size={54} />
      </svg>
      <div>
        {VIEWS.map(([name, a], i) => (
          <button key={name} type="button" aria-pressed={picked === i} onClick={() => go(i)}>
            <svg viewBox="-34 -34 68 68" aria-hidden="true"><Cube angle={a} size={17} /></svg>
            {name}
          </button>
        ))}
      </div>
    </figure>
  );
}
