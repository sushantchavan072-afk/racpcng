'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/** Shooting stars across the site: one from every click or tap, and now and then one on its own. */
export default function ShootingStars() {
  const layer = useRef(null);
  const off = usePathname().startsWith('/admin'); // the admin sign-in has its own sky

  useEffect(() => {
    if (off || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const rand = (a, b) => a + Math.random() * (b - a);
    const fall = (x, y, far) => {
      const box = layer.current;
      if (!box || box.childElementCount > 40) return;
      const star = document.createElement('i');
      star.style.left = `${x}px`;
      star.style.top = `${y}px`;
      box.append(star);
      const turn = `rotate(${rand(-38, -20)}deg)`;
      star.animate([
        { opacity: 0, transform: `${turn} translateX(0)` },
        { opacity: 1, offset: 0.12 },
        { opacity: 0, transform: `${turn} translateX(-${far}px)` },
      ], { duration: rand(750, 1150), easing: 'cubic-bezier(.3, 0, .6, 1)' }).onfinish = () => star.remove();
    };
    const onDown = (e) => { if (e.button === 0) fall(e.clientX, e.clientY, rand(260, 420)); };
    let timer;
    const now = () => {
      timer = setTimeout(() => {
        if (!document.hidden) fall(rand(0.3, 1.05) * innerWidth, rand(-0.05, 0.45) * innerHeight, rand(420, 720));
        now();
      }, rand(4000, 10000));
    };
    now();
    addEventListener('pointerdown', onDown);
    return () => { clearTimeout(timer); removeEventListener('pointerdown', onDown); };
  }, [off]);

  return off ? null : <div ref={layer} className="shooting" aria-hidden="true" />;
}
