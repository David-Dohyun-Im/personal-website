'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

/** The word-by-word fade plays once, on arrival. Moving between pages after that is immediate. */
export default function Opening() {
  const path = usePathname(), first = useRef(path);
  useEffect(() => {
    const end = () => document.documentElement.classList.remove('opening');
    if (path !== first.current) return end();
    const timer = setTimeout(end, 2200);
    return () => clearTimeout(timer);
  }, [path]);
  return null;
}
