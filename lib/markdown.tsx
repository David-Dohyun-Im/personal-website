import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { FIGURES } from './figures';
import { PLACES } from './places';

export const slugify = (t: string) => t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

const SWEEP = 800; // ms for the opening fade to travel down the text

/** Minimal markdown: ## and ### headings, > quotes, - and 1. lists, --- lines, ![alt](src), [text](url), **bold**, *em*,
 *  {{Name}} for a place in places.ts, [[name]] for a drawing in figures.tsx. A photo on its own line gets its text as a caption. */
export function render(src: string) {
  const scenes = new Set<string>();
  const total = src.length;
  let seen = 0, key = 0;
  const delay = () => ({ animationDelay: Math.round(Math.min(seen / Math.min(total, 1600), 1) * SWEEP) + 'ms' });

  // "I" stays with the word after it, so it never hangs at the end of a line
  const words = (t: string): ReactNode[] => t.replace(/(^|\s)I\s+(?=\S)/g, '$1I\u00a0').split(/([^\S\u00a0]+)/).filter(Boolean).map(w => {
    const style = delay();
    seen += w.length;
    return w.trim() ? <span key={key++} className="in word" style={style}>{w}</span> : w;
  });
  // a link fades in whole, so its dotted underline stays in one piece
  const anchor = (text: string, href?: string, scene?: string) => {
    const props = { className: 'in', style: delay(), 'data-scene': scene };
    seen += text.length;
    if (!href) return <span key={key++} tabIndex={0} {...props} className="in hint">{text}</span>;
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
        const [name, href] = m[1].split('|');
        const place = PLACES[name];
        if (!place) throw new Error('No such place: ' + name);
        if (place.scene) scenes.add(name);
        const next = line.slice(at).match(/^[.,;:!?]+/)?.[0] ?? '';
        at += next.length;
        const link = anchor(name, href ?? place.href, place.scene);
        // plain inline or inside the card's box, so it never wraps away from the name
        const after = next && <span key={key++} className="in" style={delay()}>{next}</span>;
        if (place.bio) out.push(<span key={key++} className="who">{link}{after}<span className="card"><b>{name}</b> {inline(place.bio)}</span></span>);
        else out.push(link, after);
      }
      else if (m[3]) out.push(<img key={key++} src={m[3]} alt={m[2]} />);
      else if (m[5]) out.push(anchor(m[4], m[5]));
      else if (m[6]) out.push(<strong key={key++}>{inline(m[6])}</strong>);
      else out.push(<em key={key++}>{inline(m[7])}</em>);
    }
    out.push(...words(line.slice(at)));
    return out;
  });

  const body = src.trim().split(/\n{2,}/).filter(Boolean).map(block => {
    const [, caption, file] = block.match(/^!\[([^\]]*)\]\(([^)]+)\)$/) ?? [];
    if (file) return (
      <figure key={key++}>
        <img src={file} alt={caption} loading="lazy" />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    );
    const [, figure] = block.match(/^\[\[(.+)\]\]$/) ?? [];
    if (figure) {
      if (!FIGURES[figure]) throw new Error('No such figure: ' + figure);
      return <Fragment key={key++}>{FIGURES[figure]}</Fragment>;
    }
    if (block === '---') return <hr key={key++} />;
    if (block.startsWith('## ')) return <h2 key={key++} id={slugify(block.slice(3))}>{inline(block.slice(3))}</h2>;
    if (block.startsWith('### ')) return <h3 key={key++}>{inline(block.slice(4))}</h3>;
    if (block.startsWith('> ')) return <blockquote key={key++}>{inline(block.replace(/^> ?/gm, ''))}</blockquote>;
    const lines = block.split('\n');
    if (lines.every(l => l.startsWith('- '))) return <ul key={key++}>{lines.map(l => <li key={key++}>{inline(l.slice(2))}</li>)}</ul>;
    if (lines.every(l => /^\d+\. /.test(l)))
      return <ol key={key++} start={parseInt(block)}>{lines.map(l => <li key={key++}>{inline(l.replace(/^\d+\. /, ''))}</li>)}</ol>;
    return <p key={key++}>{inline(block)}</p>;
  });
  return { body, scenes: [...scenes] };
}
