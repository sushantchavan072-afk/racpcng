'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

/**
 * Every page change animates (globals.css, "Page transitions"): a click on a link to another page starts a
 * view transition, the old screen lifts away and the new one rises in. The browser animates two screen-sized
 * snapshots on the graphics card, so it stays smooth however long the page. Browsers without view transitions,
 * and reduced motion, just navigate (the page's own entrance still plays there).
 */
export default function PageTransitions() {
  const router = useRouter();
  const pathname = usePathname();
  const arrived = useRef(null); // resolves the running transition once the new page is on screen

  useEffect(() => { arrived.current?.(); arrived.current = null; }, [pathname]);

  useEffect(() => {
    if (!document.startViewTransition) return undefined;
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href]');
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return; // other sites, same-page anchors
      if (url.pathname.startsWith('/api/') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      e.preventDefault(); // Next's Link sees this and leaves the navigation to us
      document.startViewTransition(() => new Promise((done) => {
        arrived.current = done;
        setTimeout(done, 2500); // never hold the old screen for long on a slow network
        router.push(url.pathname + url.search + url.hash);
      }));
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  return null;
}
