import Link from 'next/link';
import type { ReactNode } from 'react';
import { PLACES } from './places';

export type Stop = [label: string, id: string];
export const slugify = (t: string) => t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

const SWEEP = 800; // ms for the opening fade to travel down the text

/** Minimal markdown: ## and ### headings, > quotes, - and 1. lists, ![alt](src), [text](url), **bold**, *em*,
 *  {{Name}} for a place in places.ts, and <!-- Label --> to give the next paragraph a stop on the side rail. */
export function render(src: string) {
  const stops: Stop[] = [];
  const scenes = new Set<string>();
  const total = src.length;
  let seen = 0, key = 0;
  const delay = () => ({ animationDelay: Math.round(Math.min(seen / Math.min(total, 1600), 1) * SWEEP) + 'ms' });

  const words = (t: string): ReactNode[] => t.split(/(\s+)/).filter(Boolean).map(w => {
    const style = delay();
    seen += w.length;
    return w.trim() ? <span key={key++} className="in word" style={style}>{w}</span> : w;
  });
  // a link fades in whole, so its dotted underline stays in one piece
  const anchor = (text: string, href: string, scene?: string) => {
    const props = { className: 'in', style: delay(), 'data-scene': scene };
    seen += text.length;
    return href.startsWith('/')
      ? <Link key={key++} href={href} {...props}>{text}</Link>
      : <a key={key++} href={href} target="_blank" rel="noopener" {...props}>{text}</a>;
  };
  const inline = (s: string): ReactNode[] => s.split('\n').flatMap((line, i) => {
    const out: ReactNode[] = i ? [<br key={key++} />] : [];
    let at = 0;
    for (const m of line.matchAll(/\{\{([^}]+)\}\}|!\[([^\]]*)\]\(([^)]+)\)|\[([^\]]+)\]\(([^)]+)\)|\*\*(.+?)\*\*|\*([^*]+)\*/g)) {
      out.push(...words(line.slice(at, m.index)));
      at = m.index + m[0].length;
      if (m[1]) {
        const place = PLACES[m[1]];
        if (!place) throw new Error('No such place: ' + m[1]);
        if (place.scene) scenes.add(m[1]);
        const next = line.slice(at).match(/^[.,;:!?]+/)?.[0] ?? '';
        at += next.length;
        // keep the punctuation on the same line as the name
        const a = anchor(m[1], place.href, place.scene);
        out.push(next ? <span key={key++} className="keep">{a}{words(next)}</span> : a);
      }
      else if (m[3]) out.push(<img key={key++} src={m[3]} alt={m[2]} />);
      else if (m[5]) out.push(anchor(m[4], m[5]));
      else if (m[6]) out.push(<strong key={key++}>{inline(m[6])}</strong>);
      else out.push(<em key={key++}>{inline(m[7])}</em>);
    }
    out.push(...words(line.slice(at)));
    return out;
  });

  let label = '';
  const body = src.trim().split(/\n{2,}/).map(block => {
    block = block.replace(/^<!-- (.+?) -->\n/, (_, l) => { label = l; return ''; });
    const stop = (text: string) => { const id = slugify(text); stops.push([text, id]); return id; };
    if (block.startsWith('## ')) return <h2 key={key++} id={stop(block.slice(3))}>{inline(block.slice(3))}</h2>;
    if (block.startsWith('### ')) return <h3 key={key++}>{inline(block.slice(4))}</h3>;
    if (block.startsWith('> ')) return <blockquote key={key++}>{inline(block.replace(/^> ?/gm, ''))}</blockquote>;
    const lines = block.split('\n');
    if (lines.every(l => l.startsWith('- '))) return <ul key={key++}>{lines.map(l => <li key={key++}>{inline(l.slice(2))}</li>)}</ul>;
    if (lines.every(l => /^\d+\. /.test(l)))
      return <ol key={key++} start={parseInt(block)}>{lines.map(l => <li key={key++}>{inline(l.replace(/^\d+\. /, ''))}</li>)}</ol>;
    const id = label ? stop(label) : undefined;
    label = '';
    return <p key={key++} id={id}>{inline(block)}</p>;
  });
  return { body, stops, scenes: [...scenes] };
}
