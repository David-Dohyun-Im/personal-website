'use client';
import { useState } from 'react';
import { FEATURES } from '@/lib/features';

/** Which feature carries each product; without one, they all matter a little. The strengths are for illustration, not measured. */
const PRODUCTS: [name: string, feature?: number][] = [['Factory', 6], ['Frontier lab', 3], ['Platform', 4], ['Luxury', 2], ['AI consumer app']];
const MIXED = [.7, .55, .85, .6, .5, .65, .45];
const HIDDEN = [5, 4];

const X = [216, 306, 392, 474], TOP = 46, GAP = 40, MID = TOP + 3 * GAP;
const at = (layer: number, i: number) => MID + (i - ([7, ...HIDDEN, 1][layer] - 1) / 2) * (layer ? 50 : GAP);
// a fixed, scattered-looking weight between 0 and 1 for each connection
const mix = (layer: number, i: number, j: number) => ((i * 37 + j * 61 + layer * 23 + i * j * 17 + 11) % 97) / 96;

function wires(feature?: number) {
  let act = FEATURES.map((_, i) => feature === undefined ? MIXED[i] : i === feature ? 1 : .07);
  const nodes = [act], lines: { d: string; w: number }[] = [];
  [...HIDDEN, 1].forEach((size, layer) => {
    const weights = act.map((a, i) => Array.from({ length: size }, (_, j) => a * (size === 1 ? 1 : .12 + .88 * mix(layer, i, j) ** (feature === undefined ? 1 : 2.2))));
    const max = Math.max(...weights.flat());
    const x1 = X[layer], x2 = X[layer + 1], c = (x2 - x1) / 2;
    weights.forEach((row, i) => row.forEach((w, j) => {
      const y1 = at(layer, i), y2 = at(layer + 1, j);
      lines.push({ d: `M${x1} ${y1}C${x1 + c} ${y1} ${x2 - c} ${y2} ${x2} ${y2}`, w: +(w / max * (feature === undefined ? .62 : 1)).toFixed(2) });
    }));
    const sums = Array.from({ length: size }, (_, j) => weights.reduce((s, row) => s + row[j], 0)), top = Math.max(...sums);
    act = sums.map(s => +(s / top).toFixed(2));
    nodes.push(act);
  });
  return { nodes, lines };
}

/** The seven features as the input layer of a neural net. `back` runs it from the output to the features. */
export default function Net({ y, back }: { y: string; back?: boolean }) {
  const [picked, setPicked] = useState(back ? PRODUCTS.length - 1 : 0);
  const [name, feature] = PRODUCTS[picked];
  const { nodes, lines } = wires(feature);
  const label = back ? `A neural net read backwards, from ${y} to the seven features`
    : `A neural net from seven features to ${y}. ${name}: ${feature === undefined ? 'every feature contributes, none dominates' : FEATURES[feature] + ' dominates'}`;
  return (
    <figure className={back ? 'net back-prop' : 'net'}>
      {!back && <div className="picks">{PRODUCTS.map(([p], i) => <button key={p} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>{p}</button>)}</div>}
      <svg viewBox="0 0 520 316" role="img" aria-label={label}>
        <g className="heads"><text x={X[0]} y="14" textAnchor="middle">X</text><text x={(X[1] + X[2]) / 2} y="14" textAnchor="middle">Hidden layers</text><text x={X[3]} y="14" textAnchor="middle">Y</text></g>
        {lines.map(({ d, w }, i) => <path key={i} d={d} style={{ strokeWidth: .6 + w * 3.2, strokeOpacity: .1 + w * .75 }} />)}
        {lines.map(({ d, w }, i) => w > .3 && <path key={'p' + i + picked} d={d} pathLength="1" className="pulse" style={{ strokeWidth: 1.5 + w * 3, animationDelay: -(i * 37 % 100) / 40 + 's' }} />)}
        {nodes.map((layer, l) => layer.map((a, i) => (
          <circle key={l + '-' + i} cx={X[l]} cy={at(l, i)} r={l === 3 ? 17 : 8} style={{ fill: `color-mix(in srgb, var(--net) ${Math.round((l === 3 ? 1 : a) * 100)}%, #fafafa)` }} />
        )))}
        {FEATURES.map((f, i) => <text key={f} x={X[0] - 18} y={at(0, i)} dy=".35em" textAnchor="end" className={feature === i ? 'main' : undefined}>{f}</text>)}
        <text x={X[3]} y={MID + 40} textAnchor="middle" className="main">{y}</text>
      </svg>
    </figure>
  );
}
