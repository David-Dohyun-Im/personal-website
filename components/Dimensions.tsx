/** Drawings for the post about living a 4D life in 3D: how dimensions add up, and how moments add up to a life. */

const S = 74; // side of the square and the cube
const LEAN = [26, -22]; // how far the cube's back is shifted from its front
const COUNT = 6; // how many slices are drawn inside a shape
const steps = Array.from({ length: COUNT }, (_, i) => i / (COUNT - 1));

const sheet = (k: number) => `translate(${LEAN[0] * k} ${LEAN[1] * k})`;

/** Points make a line, lines make a plane, planes make a space. In each one, the piece it is made of keeps passing through. */
export function Dimensions() {
  const top = 48;
  return (
    <figure className="draw">
      <svg viewBox="0 0 520 176" role="img" aria-label="점이 모여 선이, 선이 모여 면이, 면이 모여 공간이 된다">
        <circle cx="44" cy={top + S / 2} r="5.5" className="solid" />

        <g transform={`translate(122 ${top + S / 2})`}>
          <path d={`M0 0H${S}`} className="faint" />
          {steps.map(k => <circle key={k} cx={S * k} r="3" className="soft" />)}
          <circle r="5.5" className="solid go" style={{ '--x': S + 'px', '--y': '0px' } as React.CSSProperties} />
        </g>

        <g transform={`translate(252 ${top})`}>
          <rect width={S} height={S} className="wash" />
          {steps.map(k => <path key={k} d={`M${S * k} 0V${S}`} className="faint" />)}
          <path d={`M0 0V${S}`} className="line go" style={{ '--x': S + 'px', '--y': '0px' } as React.CSSProperties} />
        </g>

        <g transform={`translate(388 ${top + 11})`}>
          {[...steps].reverse().map(k => <rect key={k} width={S} height={S} transform={sheet(k)} className="wash faint" />)}
          <path d={`M0 0l${LEAN}M${S} 0l${LEAN}M${S} ${S}l${LEAN}`} className="faint" />
          <rect width={S} height={S} className="line pane go" style={{ '--x': LEAN[0] + 'px', '--y': LEAN[1] + 'px' } as React.CSSProperties} />
        </g>

        {[[44, '점', '0차원'], [159, '선', '1차원'], [289, '면', '2차원'], [438, '공간', '3차원']].map(([x, name, dim]) => (
          <text key={name} x={x} y="166" textAnchor="middle"><tspan className="main">{name}</tspan><tspan dx="5">{dim}</tspan></text>
        ))}
      </svg>
    </figure>
  );
}

const life = (x: number) => 88 - 26 * Math.sin((x - 20) / 62) - 14 * Math.sin((x - 20) / 27 + 1);
const trace = (from: number, to: number) => 'M' + Array.from({ length: 81 }, (_, i) => from + (to - from) * i / 80).map(x => `${x.toFixed(1)} ${life(x).toFixed(1)}`).join('L');
const MOMENTS = [56, 138, 220, 302, 384, 466];
const LOVE = 3, BIG = 82;

/** A cube around a point, seen from slightly above. */
function Cube({ size, className }: { size: number; className: string }) {
  const h = size / 2, d = size * .3, f = -h - d / 2, t = -h + d / 2;
  return (
    <g className={className}>
      <path className="body" d={`M${f} ${t}l${d} ${-d}h${size}v${size}l${-d} ${d}h${-size}z`} />
      <path d={`M${f} ${t}h${size}v${size}h${-size}zM${f} ${t}l${d} ${-d}h${size}l${-d} ${d}M${f + size} ${t + size}l${d} ${-d}v${-size}`} />
      <path className="hidden" d={`M${f} ${t + size}l${d} ${-d}h${size}M${f + d} ${t + size - d}v${-size}`} />
    </g>
  );
}

/** Moments of 3D strung along time. With `love`, one of them holds the shape of the whole life. */
export function Life({ love }: { love?: boolean }) {
  const all = trace(8, 512);
  return (
    <figure className={love ? 'draw life love' : 'draw life'}>
      <svg viewBox={`0 0 520 ${love ? 222 : 196}`} role="img" aria-label={love ? '여러 순간 중 사랑의 순간에만 인생 전체의 모양이 담겨 있다' : '3차원의 순간들이 시간을 따라 모여 4차원의 삶이 된다'}>
        <path d={all} className="path" />
        {!love && <path d={all} pathLength="1" className="path run" />}
        {MOMENTS.map((x, i) => (
          <g key={x} transform={`translate(${x} ${life(x).toFixed(1)})`}>
            {love && i === LOVE ? <>
              <Cube size={BIG} className="cube on" />
              <path d={all} transform="scale(.135 .46) translate(-260 -88)" className="path small" />
            </> : <>
              <Cube size={34} className="cube" />
              <circle r="4" className="solid" />
            </>}
          </g>
        ))}
        {love
          ? <text x={MOMENTS[LOVE]} y="216" textAnchor="middle" className="main">사랑</text>
          : <><text x="8" y="188">3차원의 순간들</text><text x="512" y="188" textAnchor="end" className="main">4차원의 삶</text><path d="M118 183H424m-5 -4l5 4l-5 4" className="axis" /></>}
      </svg>
    </figure>
  );
}
