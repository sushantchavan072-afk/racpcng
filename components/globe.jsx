'use client';

import createGlobe from 'cobe';
import { useEffect, useRef } from 'react';

/**
 * A dotted globe (cobe, WebGL) turned to Pune, with a pulse on the club's home (after 21st.dev's "Cobe Globe Pulse").
 * It sways gently around Pune rather than spinning, so the pulse stays in view, and can be dragged sideways.
 * Draws only while on screen; one still frame for reduced motion.
 */
const PUNE = [18.52, 73.86];
const rad = (d) => (d * Math.PI) / 180;
const HOME_PHI = Math.PI - (rad(PUNE[1]) - Math.PI / 2); // cobe's angle that faces this longitude
const HOME_THETA = rad(PUNE[0]) * 0.8;

// id: unique per page (it names the CSS anchor). lift: how far (radians) Pune sits above the middle, e.g. near the rim of a horizon.
export default function Globe({ className = '', id = 'pune', lift = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let globe = null;
    let raf = 0;
    let t0 = 0;
    let drag = null; // { x, from }
    let offset = 0;
    let stopIo = () => {};
    const phi = (now) => HOME_PHI + offset + (still ? 0 : Math.sin((now - t0) / 5200) * 0.35);
    const behind = !canvas.closest('.intro'); // the hero's globe waits while the intro covers it
    const frame = (now) => {
      if (!(behind && document.documentElement.classList.contains('intro-on'))) globe.update({ phi: phi(now) });
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      const width = canvas.offsetWidth;
      if (!width || globe) return;
      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(devicePixelRatio || 1, 2), width, height: width,
        phi: HOME_PHI, theta: HOME_THETA - lift, dark: 1, diffuse: 1.2, mapSamples: 16000, mapBrightness: 5, mapBaseBrightness: 0.02,
        baseColor: [0.32, 0.28, 0.24], markerColor: [0.94, 0.72, 0.4], glowColor: [0.16, 0.12, 0.08], opacity: 0.85,
        markers: [{ location: PUNE, size: 0.05, id }], markerElevation: 0,
      });
      t0 = performance.now();
      canvas.classList.add('is-ready'); // fades in (CSS)
      if (still) return;
      const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(frame); });
      io.observe(canvas);
      stopIo = () => io.disconnect();
    };
    const ro = new ResizeObserver(() => { if (canvas.offsetWidth) { ro.disconnect(); start(); } });
    ro.observe(canvas);

    // Drag sideways to turn it; vertical swipes still scroll the page (touch-action: pan-y).
    const down = (e) => { drag = { x: e.clientX, from: offset }; };
    const move = (e) => { if (drag) offset = drag.from + (e.clientX - drag.x) / 300; };
    const up = () => { drag = null; };
    canvas.addEventListener('pointerdown', down);
    addEventListener('pointermove', move, { passive: true });
    addEventListener('pointerup', up, { passive: true });
    return () => {
      ro.disconnect(); stopIo(); cancelAnimationFrame(raf); globe?.destroy();
      canvas.removeEventListener('pointerdown', down);
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', up);
    };
  }, [id, lift]);
  return (
    <div className={`globe ${className}`} aria-hidden="true">
      <canvas ref={ref} />
      <span className="globe__pulse" style={{ positionAnchor: `--cobe-${id}`, opacity: `var(--cobe-visible-${id}, 0)` }}><i /><i /><b /></span>
    </div>
  );
}
