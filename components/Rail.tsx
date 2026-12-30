import Link from 'next/link';

const TABS = [['Home', '/'], ['Sume', '/sume'], ['Thoughts', '/thoughts'], ['Moments', '/moments']];

/** The pages, by name, at the left edge. The one being read is darker. */
export default function Rail({ path }: { path: string }) {
  return (
    <nav aria-label="Pages">
      {TABS.map(([label, href]) => (
        <Link key={href} href={href} aria-current={path === href ? 'page' : path.startsWith(href + '/') ? 'true' : undefined}>{label}</Link>
      ))}
    </nav>
  );
}
