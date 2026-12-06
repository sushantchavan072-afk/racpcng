'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from './icons';
import Globe from './globe';

/**
 * The opening, once per visit: the club's name types itself out (with quiet key clicks), then "Stellar Pursuit"
 * rises letter by letter as it comes forward in 3D with a soft chime; stars drift in out of deep space and the globe rises as a horizon, Pune glowing on it; the sky collapses into one point
 * and goes supernova (a lens flare and light-speed rays), and the camera moves through the words onto the site.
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
    rise(dur) {
      if (ac.state !== 'running') return;
      const t = ac.currentTime;
      tone(t, 'sine', 180, 520, 0.08, dur * 0.9, dur * 0.1); // builds while the stars gather
      const f = burst(t, 'bandpass', 400, 1, 0.08, dur * 0.95, dur * 0.05);
      f.frequency.exponentialRampToValueAtTime(2600, t + dur);
    },
    bang() {
      if (ac.state !== 'running') return;
      const t = ac.currentTime;
      tone(t, 'sine', 110, 34, 0.8, 0.005, 1.2); // the boom
      burst(t, 'lowpass', 800, 0.7, 0.5, 0.003, 0.6); // its body
      burst(t, 'highpass', 4200, 0.8, 0.14, 0.01, 1.1).frequency.exponentialRampToValueAtTime(500, t + 1.1); // the rays rushing out
      [1318.5, 1760, 2637].forEach((hz, i) => tone(t + 0.08 + i * 0.07, 'sine', hz, hz, 0.05, 0.01, 1.5)); // starlight after it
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
      await wait(300);
      if (!alive) return;
      // ...and Stellar Pursuit comes forward out of the dark while each letter rises out of its line
      // (the cut reveal from 21st.dev's Vertical Cut Reveal: letters never overlap or squash).
      theme.style.opacity = 1;
      theme.animate([{ transform: 'translateZ(-260px) rotateX(16deg)' }, { transform: 'none' }], { duration: 1600, easing: 'cubic-bezier(.16, 1, .3, 1)' });
      letters.forEach((el, i) => el.animate([{ transform: 'translateY(105%)' }, { transform: 'none' }],
        { duration: 900, delay: 120 + i * 45, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' }));
      fx?.chime();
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
      // ...and home rises into view: a horizon of the globe below the words, Pune glowing near its rim.
      q('.intro__globe').animate([{ opacity: 0, transform: 'translateY(60px) scale(.94)' }, { opacity: 1, transform: 'none' }],
        { duration: 2400, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'forwards' });
      fx?.rise(3);
      await wait(2350);
      if (!alive) return;
      // ...then the whole sky collapses into one point behind the words (the title is pulled in a little)...
      const field = q('.intro__stars');
      const cx = field.clientWidth / 2;
      const cy = field.clientHeight / 2;
      stars.forEach(({ el, glow, z }) => el.animate([{ opacity: glow, transform: `translateZ(${z}px)` },
        { opacity: 1, transform: `translate(${cx - el.offsetLeft}px, ${cy - el.offsetTop}px) translateZ(${z}px) scale(.4)` }],
      { duration: 650, easing: 'cubic-bezier(.7, 0, .9, .4)', fill: 'forwards' }));
      theme.animate([{ transform: 'none' }, { transform: 'scale(.965)' }], { duration: 650, easing: 'cubic-bezier(.7, 0, .9, .4)', fill: 'forwards' });
      q('.intro__core').animate([{ opacity: 0, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 300, delay: 380, easing: 'ease-in', fill: 'forwards' });
      await wait(680);
      if (!alive) return;
      // ...and goes supernova: the point blooms into light, a lens flare streaks across, rays race outward
      // at light speed, and the title punches forward. (Light-speed rays after 21st.dev's Light Speed / Warp Tunnel.)
      fx?.bang();
      stars.forEach(({ el }) => el.getAnimations().forEach((x) => x.cancel()));
      q('.intro__core').animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(2.6)' }], { duration: 380, easing: 'ease-out', fill: 'forwards' });
      q('.intro__bloom').animate([{ opacity: 0, transform: 'scale(.02)' }, { opacity: 0.95, transform: 'scale(.55)', offset: 0.18 }, { opacity: 0, transform: 'scale(1)' }],
        { duration: 1400, easing: 'cubic-bezier(.1, .7, .3, 1)' });
      q('.intro__flare').animate([{ opacity: 1, transform: 'scaleX(0)' }, { opacity: 1, transform: 'scaleX(1)', offset: 0.22 }, { opacity: 0, transform: 'scaleX(1.15) scaleY(.3)' }],
        { duration: 1200, easing: 'cubic-bezier(.16, 1, .3, 1)' });
      root.querySelectorAll('.intro__rays i').forEach((el, i, all) => {
        const a = (i / all.length) * 360 + rand(-4, 4);
        el.style.height = `${rand(1, 2.4)}px`;
        el.animate([{ opacity: 1, transform: `rotate(${a}deg) translateX(1vmax) scaleX(.05)` }, { opacity: 0, transform: `rotate(${a}deg) translateX(${rand(55, 80)}vmax) scaleX(1)` }],
          { duration: rand(800, 1200), delay: rand(0, 90), easing: 'cubic-bezier(.2, .7, .3, 1)', fill: 'backwards' });
      });
      theme.animate([{ transform: 'scale(.965) translateZ(140px)' }, { transform: 'none' }], { duration: 1000, easing: 'cubic-bezier(.16, 1, .3, 1)', fill: 'forwards' });
      q('.intro__globe').animate([{ transform: 'translateY(14px)' }, { transform: 'none' }], { duration: 1000, easing: 'cubic-bezier(.16, 1, .3, 1)', composite: 'add' });
      await wait(900);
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
      <Globe className="intro__globe" id="pune-intro" lift={1.05} />
      <div className="intro__stage" aria-hidden="true">
        <div className="intro__stars">{Array.from({ length: 34 }, (_, i) => <i key={i} />)}</div>
        <span className="intro__flare" />
        <div className="intro__rays">{Array.from({ length: 44 }, (_, i) => <i key={i} />)}</div>
        <span className="intro__bloom" />
        <span className="intro__core" />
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
