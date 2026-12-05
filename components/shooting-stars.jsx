'use client';

import { useEffect, useRef } from 'react';

/** Shooting stars in the home page's hero sky: one from every click or tap there, and now and then one on its own. */
export default function ShootingStars() {
  const layer = useRef(null);

  useEffect(() => {
    const box = layer.current;
    const hero = box?.parentElement;
    if (!hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const rand = (a, b) => a + Math.random() * (b - a);
    const fall = (x, y, far) => {
      if (box.childElementCount > 40) return;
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
    const onDown = (e) => {
      if (e.button !== 0) return;
      const r = hero.getBoundingClientRect();
      fall(e.clientX - r.left, e.clientY - r.top, rand(260, 420));
    };
    // On their own only while the hero is on screen.
    let seen = true;
    const io = new IntersectionObserver(([en]) => { seen = en.isIntersecting; });
    io.observe(hero);
    let timer;
    const now = () => {
      timer = setTimeout(() => {
        if (seen && !document.hidden) fall(rand(0.3, 1.05) * hero.clientWidth, rand(-0.05, 0.45) * hero.clientHeight, rand(420, 720));
        now();
      }, rand(4000, 10000));
    };
    now();
    hero.addEventListener('pointerdown', onDown);
    return () => { clearTimeout(timer); io.disconnect(); hero.removeEventListener('pointerdown', onDown); };
  }, []);

  return <div ref={layer} className="shooting" aria-hidden="true" />;
}
