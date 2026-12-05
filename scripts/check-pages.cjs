// Page checks against a running build: BASE=http://localhost:3100 node scripts/check-pages.cjs
const { chromium } = require('playwright');

const BASE = process.env.BASE || 'http://localhost:3100';
const ROUTES = ['/', '/about', '/teams', '/avenues', '/avenues/community-service', '/avenues/public-image', '/events', '/events/club-assembly',
  '/blog', '/blog/why-next-gen', '/gallery', '/reviews', '/sponsorship', '/contact', '/join', '/bod-application', '/faqs',
  '/district-3131', '/rotary-information', '/privacy-policy', '/terms-and-conditions'];
const WIDTHS = [1440, 390, 320];

const CHECKS = [
  { name: 'no-page-errors', run: async (page) => (page.errors.length ? page.errors.join('; ') : null) },
  { name: 'no-glass-or-italic', run: (page) => page.evaluate(() => {
    for (const el of document.querySelectorAll('body *')) {
      const s = getComputedStyle(el);
      if (s.backdropFilter && s.backdropFilter !== 'none') return `backdrop-filter on ${el.className}`;
      const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (ownText && s.fontStyle === 'italic') return `italic on <${el.tagName.toLowerCase()} class="${el.className}">`;
    }
    return null;
  }) },
  { name: 'no-repeated-requests', run: async (page) => {
    const many = Object.entries(page.requests).filter(([, n]) => n > 3);
    return many.length ? many.map(([u, n]) => `${u} x${n}`).join(', ') : null;
  } },
  { name: 'home-strip-even', widths: [1440], routes: ['/'], run: (page) => page.evaluate(() => {
    if (document.querySelector('.card-white, .testimonial')) return 'old .card-white/.testimonial still present';
    const kids = [...(document.querySelector('.strip')?.children ?? [])].map((k) => k.getBoundingClientRect());
    if (kids.length < 2 || kids.length > 3) return `${kids.length} tiles`;
    const off = kids.some((r) => Math.abs(r.width - kids[0].width) > 2 || Math.abs(r.height - kids[0].height) > 2);
    return off ? kids.map((r) => `${Math.round(r.width)}x${Math.round(r.height)}`).join(' ') : null;
  }) },
  { name: 'join-only-home', run: (page, route) => page.evaluate((home) => {
    const has = !!document.querySelector('.join-band') && !!document.querySelector('.faces');
    const any = !!document.querySelector('.join-band, .faces');
    return home ? (has ? null : 'join band or faces missing on home') : (any ? 'join band or faces on an inner page' : null);
  }, route === '/') },
  { name: 'avenue-complete', routes: ['/avenues/community-service', '/avenues/public-image'], run: (page) => page.evaluate(() => {
    const miss = [];
    if (!document.querySelector('.avenue-facts')) miss.push('facts');
    if (!document.querySelector('.signature li')) miss.push('signature');
    if (!document.querySelector('form')) miss.push('form');
    if (document.querySelectorAll('.avenue-nav a').length !== 2) miss.push('nav');
    return miss.length ? `missing ${miss.join(', ')}` : null;
  }) },
  { name: 'contrast-light-muted', widths: [1440], routes: ['/events'], run: (page) => page.evaluate(() => {
    const c = getComputedStyle(document.querySelector('.upcoming__light .event__time')).color;
    return c === 'rgb(111, 104, 97)' ? null : c;
  }) },
  { name: 'cards-unnumbered', widths: [1440], routes: ['/', '/avenues', '/join'], run: (page, route) => page.evaluate((want) => {
    const n = document.querySelectorAll('.card .tile').length;
    return n === want ? null : `${n} numbered cards, want ${want}`;
  }, route === '/join' ? 3 : 0) },
  { name: 'team-two-up', widths: [390], routes: ['/teams'], run: (page) => page.evaluate(() => {
    const [a, b] = document.querySelectorAll('.team li');
    return a.offsetTop === b.offsetTop ? null : 'team is one per row';
  }) },
  { name: 'sticky-header', widths: [1440, 390], routes: ['/teams'], motion: 'both', run: async (page) => {
    await page.evaluate(() => scrollTo(0, 2000));
    await page.waitForTimeout(300);
    return page.evaluate(async () => {
      const bad = [];
      // Phones: the header scrolls away and the bottom bar stays.
      if (innerWidth < 900) {
        const t = document.querySelector('.tabbar');
        await Promise.all(t.getAnimations().map((a) => a.finished));
        const r = t.getBoundingClientRect();
        if (getComputedStyle(t).position !== 'fixed') bad.push('tabbar not fixed');
        if (r.bottom > innerHeight || r.top < innerHeight / 2) bad.push(`tabbar at ${Math.round(r.top)}..${Math.round(r.bottom)}`);
        return bad.length ? bad.join(', ') : null;
      }
      const h = document.querySelector('.header');
      await Promise.all(h.getAnimations().map((a) => a.finished));
      if (!h.classList.contains('header--compact')) bad.push('no header--compact');
      if (getComputedStyle(h).position !== 'fixed') bad.push('not fixed');
      if (h.getBoundingClientRect().top !== 0) bad.push(`top ${h.getBoundingClientRect().top}`);
      return bad.length ? bad.join(', ') : null;
    });
  } },
  { name: 'rows-rise-together', widths: [1440, 390], run: (page) => page.evaluate(() => {
    // Items side by side must rise with the same delay, or for a moment they sit at different heights.
    const rows = new Map();
    for (const el of document.querySelectorAll('.rv.in')) {
      const key = el.parentElement;
      if (!rows.has(key)) rows.set(key, new Map());
      const top = Math.round(el.offsetTop);
      const seen = rows.get(key);
      const i = el.style.getPropertyValue('--i');
      if (seen.has(top) && seen.get(top).i !== i) return `<${el.tagName.toLowerCase()} class="${el.className}"> delay ${i}, its row-mate ${seen.get(top).i}`;
      seen.set(top, { i });
    }
    return null;
  }) },
  { name: 'counters-land-exactly', widths: [1440], routes: ['/', '/rotary-information', '/district-3131'], run: async (page) => {
    await page.waitForTimeout(1900);
    return page.evaluate(async () => {
      const html = new DOMParser().parseFromString(await (await fetch(location.href)).text(), 'text/html');
      const want = [...html.querySelectorAll('.stats__item dd')].map((d) => d.textContent);
      const got = [...document.querySelectorAll('.stats__item dd')].map((d) => d.textContent);
      if (getComputedStyle(document.querySelector('.stats__item dd')).fontVariantNumeric.indexOf('tabular-nums') < 0) return 'counters are not tabular-nums (digits wobble while counting)';
      return want.join() === got.join() ? null : `ended at ${got.join(' | ')}, want ${want.join(' | ')}`;
    });
  } },
  { name: 'smooth-animations', widths: [1440], routes: ['/'], run: (page) => page.evaluate(() => {
    // Only transform and opacity animate on the compositor; blur, letter-spacing and box sizes are redrawn every frame.
    const bad = [];
    for (const sheet of document.styleSheets) {
      let rules; try { rules = [...sheet.cssRules]; } catch { continue; }
      const walk = (list) => list.forEach((r) => {
        if (r.cssRules && !(r instanceof CSSKeyframesRule)) walk([...r.cssRules]);
        if (r instanceof CSSKeyframesRule && /filter|letter-spacing|background-position|\b(width|height|top|left|margin|padding)\s*:/.test(r.cssText)) bad.push(r.name);
      });
      walk(rules);
    }
    if (document.documentElement.style.getPropertyValue('--mx')) bad.push('pointer writes --mx on <html> every move');
    return bad.length ? [...new Set(bad)].join(', ') : null;
  }) },
  { name: 'meta-description', widths: [1440], run: (page) => page.evaluate(() => (document.querySelector('meta[name=description]')?.content.trim() ? null : 'no description')) },
  { name: 'no-sideways-scroll', widths: [320], run: (page) => page.evaluate(() => {
    if (document.documentElement.scrollWidth <= innerWidth) return null;
    const wide = [...document.querySelectorAll('body *')].find((el) => el.getBoundingClientRect().right > innerWidth + 1);
    return `scrollWidth ${document.documentElement.scrollWidth}${wide ? ` (first wide: <${wide.tagName.toLowerCase()} class="${wide.className}">)` : ''}`;
  }) },
];

(async () => {
  const browser = await chromium.launch();
  let failed = 0;
  const only = process.env.ONLY;
  for (const width of WIDTHS) {
    for (const reducedMotion of ['no-preference', 'reduce']) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion });
      for (const route of ROUTES) {
        const todo = CHECKS.filter((c) => (!only || c.name === only) && (!c.widths || c.widths.includes(width)) && (!c.routes || c.routes.includes(route))
          && (reducedMotion === 'no-preference' || c.motion === 'both'));
        if (!todo.length) continue;
        const page = await ctx.newPage();
        page.errors = []; page.requests = {};
        page.on('pageerror', (e) => page.errors.push(e.message));
        page.on('request', (r) => { page.requests[r.url()] = (page.requests[r.url()] || 0) + 1; });
        await page.goto(BASE + route, { waitUntil: 'networkidle' });
        await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } scrollTo(0, 0); });
        await page.waitForTimeout(300);
        for (const c of todo) {
          const detail = await c.run(page, route, width);
          if (detail) { failed++; console.log(`FAIL ${c.name} ${route} @${width}${reducedMotion === 'reduce' ? ' reduced-motion' : ''}: ${detail}`); }
        }
        await page.close();
      }
      await ctx.close();
    }
  }
  await browser.close();
  for (const c of CHECKS) if (!only || c.name === only) console.log(`checked ${c.name}`);
  console.log(failed ? `${failed} failure(s)` : 'PASS all');
  process.exit(failed ? 1 : 0);
})();
