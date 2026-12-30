'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

/** The word-by-word fade plays once, on arrival. Moving between pages after that is immediate. */
export default function Opening({ routes }: { routes: string[] }) {
  const router = useRouter();
  // fetch the other pages up front, so no click ever waits, including the way back
  useEffect(() => { for (const r of routes) router.prefetch(r); }, [router, routes]);
  const path = usePathname(), first = useRef(path);
  useEffect(() => {
    const end = () => document.documentElement.classList.remove('opening');
    if (path !== first.current) return end();
    const timer = setTimeout(end, 2200);
    return () => clearTimeout(timer);
  }, [path]);
  return null;
}
