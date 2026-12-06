'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

/**
 * The Rotary family as an orbit (after 21st.dev's "Orbiting Circles 02"): the club's crest on a slowly turning
 * globe of points, with the Rotary, Rotaract and Interact wheels circling it on three rings. The wheels travel
 * round but stay upright (they never spin). Still for reduced motion; the globe only draws while on screen.
 */
const WHEELS = [
  { src: '/images/logos/wheel-rotaract.png', alt: 'Rotaract' },
  { src: '/images/logos/wheel-rotary.png', alt: 'Rotary' },
  { src: '/images/logos/wheel-interact.png', alt: 'Interact' },
];
// Each ring carries the three wheels a third of a turn apart, the rings turning alternately and offset.
const RINGS = [0, 1, 2].map((r) => ({
  duration: 36 + r * 12,
  wheels: WHEELS.map((w, i) => ({ ...w, angle: r * 40 + i * 120 })),
}));

/** A sphere of points (Fibonacci lattice) turning slowly, drawn on a canvas. */
function Globe() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const N = 700;
    const pts = Array.from({ length: N }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / N;
      const r = Math.sqrt(1 - y * y);
      const t = i * Math.PI * (3 - Math.sqrt(5));
      return [Math.cos(t) * r, y, Math.sin(t) * r];
    });
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let angle = 0.6;
    let last = 0;
    const draw = (now) => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const size = canvas.clientWidth;
      if (canvas.width !== Math.round(size * dpr)) canvas.width = canvas.height = Math.round(size * dpr);
      if (last) angle += (now - last) * 0.00008;
      last = now;
      const R = (canvas.width / 2) * 0.96;
      const c = canvas.width / 2;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const [x, y, z] of pts) {
        const rx = x * cos - z * sin;
        const rz = x * sin + z * cos; // -1 back … 1 front
        const tilt = y * 0.96 - rz * 0.28; // a slight forward tilt
        const front = (rz + 1) / 2;
        ctx.globalAlpha = 0.12 + front * 0.6;
        ctx.fillStyle = front > 0.55 ? '#c99a4b' : '#8f8780';
        ctx.beginPath();
        ctx.arc(c + rx * R, c - tilt * R, (0.6 + front * 1.1) * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!still) raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (e.isIntersecting) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return <canvas ref={ref} className="orbit__globe" aria-hidden="true" />;
}

export default function FamilyOrbit({ crest }) {
  return (
    <div className="orbit" role="img" aria-label="The Rotary family: Rotary, Rotaract and Interact around our club">
      <Globe />
      {RINGS.map((ring, r) => (
        <div key={r} className={`orbit__ring orbit__ring--${r + 1}${r % 2 ? ' is-ccw' : ''}`} style={{ '--dur': `${ring.duration}s` }}>
          {ring.wheels.map((w) => (
            <div key={w.alt} className="orbit__arm" style={{ '--a': `${w.angle}deg` }}>
              <span className="orbit__icon" style={{ '--a': `${-w.angle}deg` }}><Image src={w.src} alt="" width={64} height={64} sizes="44px" /></span>
            </div>
          ))}
        </div>
      ))}
      <Image src={crest} alt="" width={566} height={525} sizes="200px" className="orbit__crest" />
    </div>
  );
}
