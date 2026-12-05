'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Everything that rises into view as you scroll. Siblings get --i so they arrive one after another.
const REVEAL = [
  '.section__head', '.card', '.event', '.team li', '.quotes li', '.stats__item', '.faq details', '.post-card',
  '.gallery li', '.tiers > li', '.contact-cards li', '.leader', '.timeline li', '.fourway li', '.split > *',
  '.facts > div', '.logos li', '.outcomes > div', '.pane', '.join-band__inner', '.section > .btn',
  '.manifesto li', '.index-list a', '.roster li', '.post-feature', '.post-list li', '.bento li', '.masonry li', '.steps li',
  '.contact-row li', '.signature li', '.avenue-facts > div', '.strip__tile', '.next-event > *', '.pull-quote', '.theme__lines > div', '.theme__close',
].join(',');

/** "2,700+" counts up from 0 to 2,700 and keeps its prefix and suffix. Years like 2008-09 count too. */
function countUp(el) {
  const m = el.textContent.match(/^(\D*)([\d,]+)(.*)$/);
  if (!m) return;
  const [, pre, num, post] = m;
  const target = Number(num.replace(/,/g, ''));
  const comma = num.includes(',');
  const start = performance.now();
  const tick = (t) => {
    const p = Math.min(1, (t - start) / 1600);
    const v = Math.round(target * (1 - (1 - p) ** 4));
    el.textContent = pre + (comma ? v.toLocaleString('en-IN') : v) + post;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export default function Motion() {
  const pathname = usePathname();

  // Scroll reveals and counters, re-armed on every page.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        if (e.target.matches('.stats__item')) countUp(e.target.querySelector('dd'));
        io.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll(REVEAL).forEach((el) => {
      el.style.setProperty('--i', Math.min([...el.parentElement.children].indexOf(el), 8));
      el.classList.add('rv');
      io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  // Pointer: the hero spotlight and cards that tilt toward it.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;
    const root = document.documentElement;
    let tilted = null;
    const onMove = (e) => {
      root.style.setProperty('--mx', `${e.clientX}px`);
      root.style.setProperty('--my', `${e.clientY}px`);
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
    return () => removeEventListener('pointermove', onMove);
  }, []);

  return null;
}
