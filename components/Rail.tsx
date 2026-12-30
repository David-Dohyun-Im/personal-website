import Link from 'next/link';

const TABS = [['Sume', '/sume'], ['Thoughts', '/thoughts'], ['Moments', '/moments']];

/** The three pages, at the left edge. The one being read has the longer, darker dash. */
export default function Rail({ path }: { path: string }) {
  return (
    <nav aria-label="Pages">
      {TABS.map(([label, href]) => (
        <Link key={href} href={href} aria-current={path === href ? 'page' : path.startsWith(href + '/') ? 'true' : undefined}>{label}</Link>
      ))}
    </nav>
  );
}
