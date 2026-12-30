'use client';
import { useState } from 'react';

/** What an agent needs to decide well, and the same structure in a company. */
export function AgentAndCompany() {
  return (
    <figure className="draw">
      <svg viewBox="0 0 520 236" role="img" aria-label="An agent decides with intelligence and context. A company area does the same with one decision maker and several context providers">
        {[
          { x: 8, title: 'Agent', from: ['Context'], ys: [112], core: 'Intelligence' },
          { x: 284, title: 'Company', from: ['Type 2', 'Type 2', 'Type 2'], ys: [62, 112, 162], core: 'Type 1' },
        ].map(({ x, title, from, ys, core }) => (
          <g key={title} transform={`translate(${x} 0)`}>
            <text x="120" y="14" textAnchor="middle" className="main">{title}</text>
            {ys.map((y, i) => (
              <g key={y}>
                <path d={`M34 ${y}C90 ${y} 96 112 146 112`} className="wire" />
                <path d={`M34 ${y}C90 ${y} 96 112 146 112`} pathLength="1" className="wire pulse" style={{ animationDelay: -i * .8 + 's' }} />
                {from.length > 1 ? <circle cx="26" cy={y} r="8" className="node" />
                  : [-12, 0, 12].map(d => <path key={d} d={`M8 ${y + d}h${d === 12 ? 16 : 26}`} className="line" />)}
              </g>
            ))}
            <circle cx="164" cy="112" r="18" className="solid" />
            <path d="M190 112H232m-6 -5l6 5l-6 5" className="axis" />
            <text x="22" y="204" textAnchor="middle" className="main">{from[0]}</text>
            <text x="164" y="204" textAnchor="middle" className="main">{core}</text>
            {from.length > 1 && <><text x="22" y="223" textAnchor="middle">n people</text><text x="164" y="223" textAnchor="middle">one person</text></>}
          </g>
        ))}
      </svg>
    </figure>
  );
}

const AREAS = [
  { area: 'Product', who: 'Chase', loud: true },
  { area: 'Korea sales', who: 'Sangwoo', loud: false },
];

/** The same person giving context in two areas, loud in one and quiet in the other. */
export function Voice() {
  const [picked, setPicked] = useState(0);
  const { area, who, loud } = AREAS[picked];
  const rings = [0, 1, 2, 3, 4, 5], a = .34, y = 88;
  return (
    <figure className="draw voice">
      <div className="picks">{AREAS.map((a, i) => <button key={a.area} type="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>{a.area}</button>)}</div>
      <svg viewBox="0 0 520 224" role="img" aria-label={`${area}: David gives context ${loud ? 'loudly and sets the direction' : 'quietly, as an opinion'}, ${who} decides`}>
        {rings.map(i => {
          const r = 40 + i * 43, on = loud || i < 2;
          return <path key={i} d={`M${(86 + r * Math.cos(a)).toFixed(1)} ${(y - r * Math.sin(a)).toFixed(1)}A${r} ${r} 0 0 1 ${(86 + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`}
            className="wave" style={{ strokeWidth: loud ? 5 - i * .45 : 1.5, opacity: on ? (loud ? 1 - i * .11 : .6 - i * .25) : 0, animationDelay: i * .16 + 's' }} />;
        })}
        <circle cx="86" cy={y} r="11" className="node" />
        <circle cx="400" cy={y} r="18" className="solid" />
        <path d={`M426 ${y}H484m-6 -5l6 5l-6 5`} className="axis" />
        <text x="86" y="198" textAnchor="middle" className="main">David</text>
        <text x="86" y="217" textAnchor="middle">{loud ? 'sets the direction' : 'shares an opinion'}</text>
        <text x="400" y="198" textAnchor="middle" className="main">{who}</text>
        <text x="400" y="217" textAnchor="middle">decides</text>
      </svg>
    </figure>
  );
}
