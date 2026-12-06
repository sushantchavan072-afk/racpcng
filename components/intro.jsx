'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from './icons';
import Globe from './globe';

/**
 * The opening, once per visit: the club's name types itself out (with quiet key clicks), then "Stellar Pursuit"
 * rises letter by letter as it comes forward in 3D with a run of bell notes; stars drift in out of deep space and the globe rises as a horizon, Pune glowing on it; after a beat
 * the globe flies to its place in the hero (turning to match it) while the dark dissolves and the home page arrives.
 * On other pages the globe sinks away instead.
 * Skipped for reduced motion, the Admin Portal and automated browsers (see INTRO_SCRIPT in app/layout.jsx).
 * Sounds are made in the browser (Web Audio). Browsers keep a page silent until the visitor first taps or
 * presses a key, so the sound starts from that moment (or from the sound button).
 */
const FIRST = 'Rotaract';
const REST = ' Club of Pune Camp Next Gen';
const THEME = ['Stellar', 'Pursuit'];

/**
 * The sounds, all synthesised and following the picture: soft key ticks while the name types, a breath as it
 * recedes, a rising run of bell notes as Stellar Pursuit's letters come up (one per letter), faint twinkles as the
 * stars drift in over a low swell for the globe, then a whoosh with the flight and a warm chord as it lands.
 * Everything rings in a small generated hall, and sits in one key (D major pentatonic) so it never clashes.
 */
const PENT = [587.33, 659.25, 739.99, 880, 987.77, 1174.66, 1318.51]; // D5 E5 F#5 A5 B5 D6 E6
function makeSfx() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  const ac = new AC();
  const out = ac.createGain();
  out.gain.value = 0.55;
  out.connect(ac.destination);
  const noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
  const ch = noise.getChannelData(0);
  for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
  // the hall: two seconds of fading noise as the impulse
  const hall = ac.createConvolver();
  const ir = ac.createBuffer(2, ac.sampleRate * 2, ac.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
  }
  hall.buffer = ir;
  const wet = ac.createGain();
  wet.gain.value = 0.4;
  hall.connect(wet).connect(out);
  const env = (g, t, peak, attack, decay) => {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  };
  const send = (g, space) => {
    g.connect(out);
    if (space) { const s = ac.createGain(); s.gain.value = space; g.connect(s).connect(hall); }
  };
  const burst = (t, type, freq, q, peak, attack, decay, space = 0) => {
    const src = ac.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    const f = ac.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t);
    f.Q.value = q;
    const g = ac.createGain();
    env(g, t, peak, attack, decay);
    src.connect(f).connect(g);
    send(g, space);
    src.start(t, Math.random() * 0.5);
    src.stop(t + attack + decay + 0.05);
    return f;
  };
  const tone = (t, type, from, to, peak, attack, decay, space = 0) => {
    const o = ac.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    if (to !== from) o.frequency.exponentialRampToValueAtTime(to, t + attack + decay);
    const g = ac.createGain();
    env(g, t, peak, attack, decay);
    o.connect(g);
    send(g, space);
    o.start(t);
    o.stop(t + attack + decay + 0.05);
  };
  const live = () => ac.state === 'running';
  return {
    ac,
    on: live,
    resume: () => ac.resume().catch(() => {}),
    close: () => ac.close().catch(() => {}),
    key(soft = false) {
      if (!live()) return;
      const t = ac.currentTime;
      burst(t, 'bandpass', 2600 + Math.random() * 1400, 1.6, soft ? 0.09 : 0.15, 0.002, 0.025, 0.15);
      tone(t, 'triangle', 190 + Math.random() * 40, 90, soft ? 0.05 : 0.09, 0.002, 0.04);
    },
    recede(dur) { // the name draws back into the dark
      if (!live()) return;
      const t = ac.currentTime;
      burst(t, 'lowpass', 2200, 0.7, 0.05, dur * 0.3, dur * 0.7, 0.5).frequency.exponentialRampToValueAtTime(260, t + dur);
    },
    title(count, step) { // a bell note as each letter rises, the second word a fifth higher
      if (!live()) return;
      const t = ac.currentTime;
      tone(t, 'sine', 73.42, 73.42, 0.16, 0.1, 2.4, 0.3); // D2, the floor under it
      tone(t + 0.05, 'sine', 146.83, 146.83, 0.05, 0.3, 2, 0.5);
      const half = Math.ceil(count / 2);
      for (let i = 0; i < count; i++) {
        const hz = PENT[i % half % PENT.length] * (i < half ? 1 : 1.5);
        const at = t + 0.12 + i * step;
        tone(at, 'sine', hz, hz, 0.028, 0.006, 0.9, 0.6);
        tone(at, 'sine', hz * 2, hz * 2, 0.006, 0.004, 0.35, 0.6); // a little shine on top
      }
    },
    stars(dur, n = 14) { // faint twinkles as they drift in
      if (!live()) return;
      const t = ac.currentTime;
      for (let i = 0; i < n; i++) {
        const hz = PENT[Math.floor(Math.random() * PENT.length)] * 2;
        tone(t + Math.random() * dur, 'sine', hz, hz, 0.008 + Math.random() * 0.008, 0.01, 0.7, 0.8);
      }
    },
    rise(dur) { // a low swell and a wind that opens as the globe comes up
      if (!live()) return;
      const t = ac.currentTime;
      tone(t, 'sine', 146.83, 146.83, 0.05, dur * 0.7, dur * 0.6, 0.4);
      tone(t, 'sine', 220.5, 220.5, 0.03, dur * 0.75, dur * 0.6, 0.4); // a hair sharp, so the fifth slowly beats
      burst(t, 'bandpass', 280, 0.8, 0.035, dur * 0.8, dur * 0.4, 0.4).frequency.exponentialRampToValueAtTime(1100, t + dur);
    },
    land(dur) { // a whoosh that follows the flight, then a soft landing and a warm chord
      if (!live()) return;
      const t = ac.currentTime;
      const f = burst(t, 'bandpass', 260, 1.1, 0.075, dur * 0.5, dur * 0.55, 0.3);
      f.frequency.exponentialRampToValueAtTime(2200, t + dur * 0.5);
      f.frequency.exponentialRampToValueAtTime(420, t + dur);
      const at = t + dur * 0.9; // the globe is all but home
      tone(at, 'sine', 120, 48, 0.2, 0.006, 0.55); // a soft thump
      [293.66, 369.99, 440, 587.33].forEach((hz, i) => tone(at + i * 0.045, 'sine', hz, hz, 0.032, 0.03, 2.6, 0.7)); // D major
      tone(at + 0.2, 'sine', 1760, 1760, 0.01, 0.01, 1.4, 0.9); // and a glint
    },
  };
}

export default function Intro() {
  const [done, setDone] = useState(false);
  const [sound, setSound] = useState('off'); // off (waiting for a tap) | on | muted
  const box = useRef(null);
  const sfx = useRef(null);
  const stop = useRef(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains('intro-on')) return undefined; // not this time: the overlay stays hidden (CSS)
    clearTimeout(window.__introGuard); // the page's own safety net is no longer needed
    const root = box.current;
    const q = (s) => root.querySelector(s);
    const line = q('.intro__line');
    const typed = q('.intro__typed');
    const theme = q('.intro__theme');
    const letters = [...root.querySelectorAll('.intro__theme b')];
    let alive = true;
    const timers = new Set();
    const wait = (ms) => new Promise((res) => { const id = setTimeout(() => { timers.delete(id); res(); }, ms); timers.add(id); });
    const rand = (a, b) => a + Math.random() * (b - a);

    const fx = makeSfx();
    sfx.current = fx;
    const wake = () => { if (!fx || fx.muted) return; fx.resume().then(() => setSound(fx.on() ? 'on' : 'off')); };
    wake();
    addEventListener('pointerdown', wake);
    addEventListener('keydown', wake);

    const finish = async (fast) => {
      if (!alive) return;
      alive = false;
      timers.forEach(clearTimeout);
      if (fast) root.getAnimations({ subtree: true }).forEach((a) => a.finish());
      try { sessionStorage.setItem('intro', '1'); } catch { /* private mode */ }
      [q('.intro__name'), theme].forEach((el) => el.animate([{ transform: 'none' }, { transform: 'translateZ(420px)', opacity: 0 }],
        { duration: 800, easing: 'cubic-bezier(.7, 0, .3, 1)', fill: 'forwards', composite: 'add' })); // the camera moves through the words
      root.classList.add('is-opening'); // fades away (CSS)
      html.classList.remove('intro-on'); // the hero's own entrance starts underneath
      await new Promise((res) => setTimeout(res, 800));
      setDone(true);
    };
    // The ending: the globe flies to the hero's globe (same place, size and turn) while the dark dissolves around it.
    const land = async () => {
      if (!alive) return;
      alive = false;
      timers.forEach(clearTimeout);
      try { sessionStorage.setItem('intro', '1'); } catch { /* private mode */ }
      const dur = 1800;
      const ease = 'cubic-bezier(.65, 0, .35, 1)';
      const globe = q('.intro__globe');
      const canvas = globe.querySelector('canvas');
      const target = document.querySelector('.hero .globe');
      html.classList.add('intro-landing'); // the hero's globe waits underneath, its place names hidden, until this one arrives (CSS)
      root.classList.add('is-landing');
      setTimeout(() => html.classList.remove('intro-on'), 420); // the hero's entrance plays once the words have gone, never over them
      fx?.land(dur / 1000);
      q('.intro__bg').animate([{ opacity: 1 }, { opacity: 0 }], { duration: dur, easing: 'cubic-bezier(.45, 0, .2, 1)', fill: 'forwards' });
      q('.intro__stage').animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(1.05)' }], { duration: 450, easing: 'cubic-bezier(.4, 0, 1, 1)', fill: 'forwards' });
      let flight = null;
      let hold = null;
      if (target) {
        globe.getAnimations().forEach((x) => x.finish()); // a rise still running (slow device) would skew the measure
        const a = globe.getBoundingClientRect();
        const b = target.getBoundingClientRect();
        const dx = b.left + b.width / 2 - (a.left + a.width / 2);
        const dy = b.top + b.height / 2 - (a.top + a.height / 2);
        canvas.dataset.land = '1'; // holds its picture for the flight (components/globe.jsx)
        target.querySelector('canvas').from = canvas.view; // the hero's globe takes the same turn, so the two pictures match exactly
        flight = globe.animate([{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${b.width / a.width})` }], { duration: dur, easing: ease, fill: 'forwards' });
        // The hero's globe stays hidden underneath until the flight ends, while the flying one dims to its brightness;
        // on the last frame they are the same picture in the same place, so the swap can't be seen (no crossfade).
        const there = target.querySelector('canvas');
        there.getAnimations().forEach((x) => x.finish()); // its own fade-in done, so this reads its resting brightness
        const end = getComputedStyle(there).opacity;
        hold = there.animate([{ opacity: 0 }, { opacity: 0 }], { duration: dur, fill: 'forwards' });
        canvas.animate([{ opacity: 1 }, { opacity: end }], { duration: dur, easing: ease, fill: 'forwards' });
      } else {
        flight = globe.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(25%)', opacity: 0 }], { duration: dur, easing: ease, fill: 'forwards' });
      }
      await flight.finished.catch(() => {});
      canvas.style.visibility = 'hidden'; // in the same frame as the hero's globe shows, never both at once
      hold?.cancel();
      html.classList.remove('intro-landing');
      setDone(true);
    };
    stop.current = () => finish(true);

    const recenter = () => { line.style.transform = `translateX(${-typed.offsetWidth / 2}px)`; };
    const type = async (text, ms, soft) => {
      for (const ch of text) {
        if (!alive) return;
        typed.textContent += ch;
        recenter();
        if (ch !== ' ') fx?.key(soft);
        await wait(ms + rand(-12, 18));
      }
    };

    (async () => {
      await wait(450);
      await type(FIRST, 95, false);
      await wait(260);
      await type(REST, 42, true);
      if (!alive) return;
      await wait(420);
      if (!alive) return;
      root.classList.add('is-typed'); // caret off
      // The stage has depth (CSS perspective): the name recedes into it, settling just above the title...
      const depth = innerWidth < 600 ? -120 : -240;
      const rise = (theme.offsetHeight / 2 + line.offsetHeight + 20) * (1000 - depth) / 1000; // in front of the title, scaled for the depth
      line.parentElement.animate([{ transform: 'none', opacity: 1 }, { transform: `translateY(${-rise}px) translateZ(${depth}px)`, opacity: 0.6 }],
        { duration: 900, easing: 'cubic-bezier(.7, 0, .2, 1)', fill: 'forwards' });
      fx?.recede(0.9);
      await wait(300);
      if (!alive) return;
      // ...and Stellar Pursuit comes forward out of the dark while each letter rises out of its line
      // (the cut reveal from 21st.dev's Vertical Cut Reveal: letters never overlap or squash).
      theme.style.opacity = 1;
      theme.animate([{ transform: 'translateZ(-260px) rotateX(16deg)' }, { transform: 'none' }], { duration: 1600, easing: 'cubic-bezier(.16, 1, .3, 1)' });
      letters.forEach((el, i) => el.animate([{ transform: 'translateY(105%)' }, { transform: 'none' }],
        { duration: 900, delay: 120 + i * 45, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' }));
      fx?.title(letters.length, 0.045); // matches the letters' stagger above
      await wait(1500);
      if (!alive) return;
      // Stars drift towards the viewer out of deep space...
      const stars = [...root.querySelectorAll('.intro__stars i')].map((el) => {
        const glow = rand(0.45, 1);
        const z = rand(-700, -60);
        Object.assign(el.style, { left: `${rand(-0.15, 1.15) * 100}%`, top: `${rand(-0.15, 1.15) * 100}%`, width: `${rand(2, 4)}px` });
        el.animate([{ opacity: 0, transform: 'translateZ(-1800px)' }, { opacity: glow, transform: `translateZ(${z}px)` }],
          { duration: 2000, delay: rand(0, 900), easing: 'cubic-bezier(.2, .6, .3, 1)', fill: 'both' });
        return { el, glow, z };
      });
      fx?.stars(2.9);
      // ...and home rises into view: a horizon of the globe below the words, Pune glowing near its rim.
      q('.intro__globe').animate([{ opacity: 0, transform: 'translateY(60px) scale(.94)' }, { opacity: 1, transform: 'none' }],
        { duration: 2400, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'forwards' });
      fx?.rise(2.4);
      await wait(2400 + 1300); // the globe arrives, and rests a moment
      if (!alive) return;
      land();
    })();

    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      removeEventListener('pointerdown', wake);
      removeEventListener('keydown', wake);
      fx?.close();
    };
  }, []);

  if (done) return null;
  const toggleSound = (e) => {
    e.stopPropagation();
    const fx = sfx.current;
    if (!fx) return;
    if (sound === 'on') { fx.muted = true; fx.ac.suspend(); setSound('muted'); } else { fx.muted = false; fx.resume().then(() => setSound(fx.on() ? 'on' : 'off')); }
  };
  return (
    <div className="intro" ref={box} role="presentation" data-lenis-prevent>
      <span className="intro__bg" />
      <Globe className="intro__globe" id="pune-intro" lift={1.05} all />
      <div className="intro__stage" aria-hidden="true">
        <div className="intro__stars">{Array.from({ length: 34 }, (_, i) => <i key={i} />)}</div>
        <div className="intro__name"><span className="intro__line"><span className="intro__typed" /><span className="intro__caret" /></span></div>
        <div className="intro__theme">
          {THEME.map((w) => <span key={w} className="intro__word">{[...w].map((c, i) => <b key={i}>{c}</b>)}</span>)}
        </div>
      </div>
      <div className="intro__tools">
        <button type="button" onClick={toggleSound} aria-label={sound === 'on' ? 'Mute' : 'Sound on'}>
          <Icon name={sound === 'on' ? 'volume-2' : 'volume-x'} size={16} />{sound === 'on' ? 'Sound on' : sound === 'muted' ? 'Muted' : 'Tap for sound'}
        </button>
        <button type="button" onClick={(e) => { e.stopPropagation(); stop.current?.(); }}>Skip</button>
      </div>
    </div>
  );
}
