'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** BexyTV wordmark: "BEXY TV" inside a TV outline (owner's brand artwork). */
export default function Logo({ href = '/', onNavigate }) {
  const pathname = usePathname();
  // Already on the homepage: go back to the top instead of doing nothing.
  const onClick = (e) => {
    onNavigate?.();
    if (href === '/' && pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href={href} className="logo" aria-label="BexyTV — home" onClick={onClick}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/bexytv-logo.svg" alt="BexyTV" width="110" height="46" className="logo__img" />
    </Link>
  );
}
