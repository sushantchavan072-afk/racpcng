'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// Everything that rises into view as you scroll. Items in the same row arrive together (never a step apart, which
// reads as misaligned); rows that arrive together follow one another.
const REVEAL = [
  '.section__head', '.card', '.event', '.team li', '.quotes li', '.stats__item', '.faq details', '.post-card',
  '.gallery li', '.tiers > li', '.contact-cards li', '.leader', '.timeline li', '.fourway li', '.split > *',
  '.facts > div', '.logos li', '.outcomes > div', '.pane', '.join-band__inner', '.section > .btn',
  '.manifesto li', '.index-list a', '.roster li', '.post-feature', '.post-list li', '.bento li', '.masonry li', '.steps li',
  '.contact-row li', '.signature li', '.avenue-facts > div', '.strip__tile', '.next-event > *', '.pull-quote', '.theme__lines > div', '.theme__close',
].join(',');

/** "2,700+" counts up from 0 to 2,700 and keeps its prefix and suffix; "1.2M" keeps its decimal. Years like 2008-09 count too. */
export function countUp(el) {
  const m = el.textContent.match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/);
  if (!m) return;
  const [, pre, num, post] = m;
  const target = Number(num.replace(/,/g, ''));
  const comma = num.includes(',');
  const decimals = num.split('.')[1]?.length ?? 0;
  const start = performance.now();
  const tick = (t) => {
    const p = Math.min(1, (t - start) / 1600);
    const v = target * (1 - (1 - p) ** 4);
    el.textContent = pre + (comma ? Math.round(v).toLocaleString('en-IN') : v.toFixed(decimals)) + post;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export default function Motion() {
  const pathname = usePathname();
  const admin = pathname.startsWith('/admin');
  const lenisRef = useRef(null);

  // Smooth, weighted scrolling for mouse wheels and trackpads. Touch screens keep their native scrolling; reduced
  // motion and the Admin Portal (an app, with its own scrolling panels) keep the browser's.
  useEffect(() => {
    if (admin || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const lenis = new Lenis({
      autoRaf: true, lerp: 0.085, anchors: { offset: -90 },
      prevent: (node) => Boolean(node.closest?.('.pill-select-list, .date-pop, .ctx, textarea, [data-lenis-prevent]')),
    });
    lenisRef.current = lenis;
    return () => { lenis.destroy(); lenisRef.current = null; };
  }, [admin]);

  // A new page starts at the top (smooth scrolling would otherwise carry the old position across).
  useEffect(() => {
    if (!location.hash) lenisRef.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  // Scroll reveals and counters, re-armed on every page.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((entries) => {
      const arriving = entries.filter((e) => e.isIntersecting);
      const rows = [...new Set(arriving.map((e) => Math.round(e.boundingClientRect.top / 8)))].sort((a, b) => a - b);
      for (const e of arriving) {
        e.target.style.setProperty('--i', Math.min(rows.indexOf(Math.round(e.boundingClientRect.top / 8)), 6));
        e.target.classList.add('in');
        if (e.target.matches('.stats__item')) countUp(e.target.querySelector('dd'));
        io.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll(REVEAL).forEach((el) => {
      el.classList.add('rv');
      io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  // Pointer: cards that tilt toward it, updated at most once a frame.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;
    let tilted = null, frame = 0, last = null;
    const onMove = (e) => { last = e; if (!frame) frame = requestAnimationFrame(tilt); };
    const tilt = () => {
      frame = 0;
      const e = last;
      const el = e.target.closest?.('.card, .quotes figure, .tiers > li, .contact-cards li, .post-card, .play');
      if (tilted && tilted !== el) { tilted.style.removeProperty('--rx'); tilted.style.removeProperty('--ry'); }
      tilted = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--rx', `${(0.5 - y) * 10}deg`);
      el.style.setProperty('--ry', `${(x - 0.5) * 12}deg`);
    };
    addEventListener('pointermove', onMove, { passive: true });
    return () => { removeEventListener('pointermove', onMove); cancelAnimationFrame(frame); };
  }, []);

  return null;
}
