'use client';

import createGlobe from 'cobe';
import { useEffect, useRef } from 'react';

/**
 * A dotted globe (cobe, WebGL) starting on Pune, with a pulse on the club's home (after 21st.dev's "Cobe Globe Pulse")
 * and dots on places in Rotary's story; pointing at (or tapping) a dot names it. With `spin` it turns slowly so every
 * place comes round (holding still while a dot is pointed at); otherwise it sways around Pune. Drag sideways to
 * turn it. Draws only while on screen; one still frame for reduced motion.
 */
export const PLACES = [
  { key: 'pune', at: [18.52, 73.86], name: 'District 3131', note: 'Pune, our home' },
  { key: 'chicago', at: [41.88, -87.63], name: 'Rotary is founded', note: 'Chicago, 1905' },
  { key: 'winnipeg', at: [49.9, -97.14], name: 'First club beyond the USA', note: 'Winnipeg, 1910' },
  { key: 'kolkata', at: [22.57, 88.36], name: 'Rotary comes to India', note: 'Kolkata, 1919' },
  { key: 'melbourne', at: [28.08, -80.61], name: 'The first Interact club', note: 'Melbourne, Florida, 1962' },
  { key: 'charlotte', at: [35.23, -80.84], name: 'The first Rotaract club', note: 'Charlotte, North Carolina, 1968' },
];
const HOME = [PLACES[0]];
const rad = (d) => (d * Math.PI) / 180;
const HOME_PHI = Math.PI - (rad(PLACES[0].at[1]) - Math.PI / 2); // cobe's angle that faces Pune's longitude
const HOME_THETA = rad(PLACES[0].at[0]) * 0.8;

// id: unique per page (it prefixes the CSS anchor names). lift: how far (radians) Pune sits above the middle.
// all: every place (otherwise only Pune).
export default function Globe({ className = '', id = 'g', lift = 0, spin = false, all = false }) {
  const ref = useRef(null);
  const held = useRef(false); // a dot is pointed at: hold still so its name stays put
  const places = all ? PLACES : HOME;
  useEffect(() => {
    const canvas = ref.current;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let globe = null;
    let raf = 0;
    let t0 = 0;
    let last = 0;
    let turned = 0; // how far the spin has gone
    let drag = null; // { x, from }
    let offset = 0;
    let stopIo = () => {};
    let drawn = false;
    let adopt = null; // { phi, theta, at }: a turn taken over from the intro's globe, eased away once it has landed
    const frame = (now) => {
      // The intro's globe keeps its last picture while it flies to the hero (intro.jsx): redrawing a near-full-screen
      // globe every frame of the flight stalls weaker graphics chips, while moving a still picture is cheap.
      if (canvas.dataset.land) return;
      const html = document.documentElement.classList;
      const behind = !canvas.closest('.intro') && (html.contains('intro-on') || html.contains('intro-landing')); // the hero's globe waits while the intro covers it
      const dt = last ? now - last : 0;
      if (spin && !behind && !held.current && !drag) turned += dt * 0.00006; // a full turn in about 100 s
      last = now;
      const sway = spin ? 0 : Math.sin((now - t0) / 5200) * 0.35;
      let phi = HOME_PHI + offset + turned + sway;
      let theta = HOME_THETA - lift;
      // The intro's globe is landing here (intro.jsx): start from exactly its picture, so the hand-over can't be seen,
      // then turn to this globe's own resting place once it has arrived.
      if (canvas.from) {
        const d = canvas.from.phi - phi;
        adopt = { phi: d - Math.round(d / (2 * Math.PI)) * 2 * Math.PI, theta: canvas.from.theta - theta, at: 0 };
        canvas.from = null;
        drawn = false;
      }
      if (adopt) {
        if (!behind && !adopt.at) adopt.at = now;
        const t = adopt.at ? Math.min(1, (now - adopt.at) / 1800) : 0;
        const k = (1 - t) ** 3; // what is left of the borrowed turn, easing out
        phi += adopt.phi * k; theta += adopt.theta * k;
        if (t === 1) adopt = null;
      }
      if (!behind || !drawn) { globe.update({ phi, theta }); canvas.view = { phi, theta }; drawn = true; } // drawn once even when waiting, so it is ready to be revealed
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      const width = canvas.offsetWidth;
      if (!width || globe) return;
      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(devicePixelRatio || 1, 2), width, height: width,
        phi: HOME_PHI, theta: HOME_THETA - lift, dark: 1, diffuse: 1.2, mapSamples: 16000, mapBrightness: 5, mapBaseBrightness: 0.02,
        baseColor: [0.32, 0.28, 0.24], markerColor: [0.94, 0.72, 0.4], glowColor: [0.16, 0.12, 0.08], opacity: 0.85,
        markers: places.map((p, i) => ({ location: p.at, size: i ? 0.03 : 0.05, id: `${id}-${p.key}` })), markerElevation: 0,
      });
      t0 = performance.now();
      canvas.classList.add('is-ready'); // fades in (CSS)
      if (still) return;
      const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); last = 0; if (e.isIntersecting) raf = requestAnimationFrame(frame); });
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
  }, [id, lift, spin, places]);
  const hold = (on) => () => { held.current = on; };
  return (
    <div className={`globe ${className}`} aria-hidden="true">
      <canvas ref={ref} />
      {places.map((p, i) => {
        const name = `${id}-${p.key}`;
        // Pinned to its marker (CSS anchor positioning); shrinks to nothing while the place is behind the globe.
        return (
          <span key={p.key} className={`globe__spot${i ? '' : ' is-home'}`} tabIndex={-1}
            style={{ positionAnchor: `--cobe-${name}`, '--seen': `var(--cobe-visible-${name}, 0)` }}
            onPointerEnter={hold(true)} onPointerLeave={hold(false)} onFocus={hold(true)} onBlur={hold(false)}>
            {!i && <span className="globe__pulse"><i /><i /><b /></span>}
            <span className="globe__tip"><b>{p.name}</b>{p.note}</span>
          </span>
        );
      })}
    </div>
  );
}
