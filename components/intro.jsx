'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from './icons';

/**
 * The opening, once per visit: the club's name types itself out (with quiet key clicks), then "Stellar Pursuit"
 * rises in letter by letter with a soft chime, and the screen fades onto the site.
 * Skipped for reduced motion, the Admin Portal and automated browsers (see INTRO_SCRIPT in app/layout.jsx).
 * Sounds are made in the browser (Web Audio). Browsers keep a page silent until the visitor first taps or
 * presses a key, so the sound starts from that moment (or from the sound button).
 */
const FIRST = 'Rotaract';
const REST = ' Club of Pune Camp Next Gen';
const THEME = ['Stellar', 'Pursuit'];

/** The sounds: soft key clicks and one low note with a chime, all synthesised. */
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
  const env = (g, t, peak, attack, decay) => {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  };
  const burst = (t, type, freq, q, peak, attack, decay) => {
    const src = ac.createBufferSource();
    src.buffer = noise;
    const f = ac.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ac.createGain();
    env(g, t, peak, attack, decay);
    src.connect(f).connect(g).connect(out);
    src.start(t, Math.random() * 0.5, attack + decay + 0.05);
    return f;
  };
  const tone = (t, type, from, to, peak, attack, decay) => {
    const o = ac.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(to, t + attack + decay);
    const g = ac.createGain();
    env(g, t, peak, attack, decay);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + attack + decay + 0.05);
  };
  return {
    ac,
    on: () => ac.state === 'running',
    resume: () => ac.resume().catch(() => {}),
    close: () => ac.close().catch(() => {}),
    key(soft = false) {
      if (ac.state !== 'running') return;
      const t = ac.currentTime;
      burst(t, 'bandpass', 2400 + Math.random() * 1800, 1.4, soft ? 0.12 : 0.2, 0.002, 0.03);
      tone(t, 'triangle', 170 + Math.random() * 50, 80, soft ? 0.06 : 0.11, 0.002, 0.045);
    },
    chime() {
      if (ac.state !== 'running') return;
      const t = ac.currentTime;
      tone(t, 'sine', 98, 92, 0.18, 0.04, 1.4); // a soft low note
      [1318.5, 1975.5].forEach((hz, i) => tone(t + 0.12 + i * 0.12, 'sine', hz, hz, 0.035, 0.02, 1.6)); // a faint chime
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
      root.classList.add('is-opening'); // fades away (CSS)
      html.classList.remove('intro-on'); // the hero's own entrance starts underneath
      await new Promise((res) => setTimeout(res, 800));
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
      line.parentElement.animate([{ transform: 'none', opacity: 1 }, { transform: `translateY(-${innerWidth < 600 ? 26 : 22}vh) scale(${innerWidth < 600 ? 0.85 : 0.6})`, opacity: 0.6 }],
        { duration: 700, easing: 'cubic-bezier(.7, 0, .2, 1)', fill: 'forwards' });
      await wait(250);
      if (!alive) return;
      // Stellar Pursuit: the letters rise in one after another, with a soft low note and a faint chime.
      theme.style.opacity = 1;
      letters.forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(35%)' }, { opacity: 1, transform: 'none' }],
        { duration: 900, delay: i * 45, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'both' }));
      fx?.chime();
      await wait(1800);
      finish(false);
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
      <div className="intro__stage" aria-hidden="true">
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
