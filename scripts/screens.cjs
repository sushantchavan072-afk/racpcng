// Screenshots of every page (desktop 1440 and phone 390) into docs/screens. Run against a production build: npm start -- -p 3100
const { chromium } = require('playwright');
const PAGES = ['/', '/about', '/teams', '/avenues', '/avenues/community-service', '/events', '/events/tree-plantation-drive', '/blog', '/blog/why-next-gen', '/gallery', '/reviews', '/sponsorship', '/contact', '/join', '/bod-application', '/faqs', '/district-3131', '/rotary-information', '/privacy-policy', '/terms-and-conditions', '/missing-page'];
const OUT = require('node:path').join(__dirname, '..', 'docs', 'screens') + '/';
const BASE = process.env.BASE || 'http://localhost:3100';
(async () => {
  const b = await chromium.launch();
  const errs = [];
  for (const [kind, opts] of [['desktop', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }], ['mobile', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 }]]) {
    const p = await b.newPage(opts);
    p.on('pageerror', e => errs.push(e.message));
    for (const [i, path] of PAGES.entries()) {
      await p.goto(BASE + path, { waitUntil: 'networkidle' });
      // load lazy images: walk down the page, then back to the top
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
      await p.waitForLoadState('networkidle');
      await p.waitForTimeout(2600); // let reveals and counters finish
      const name = String(i + 1).padStart(2, '0') + '-' + (path === '/' ? 'home' : path.slice(1).replace(/\//g, '-'));
      // grow the window to the page instead of fullPage capture, which drops the animated header items
      const h = await p.evaluate(() => document.documentElement.scrollHeight);
      await p.setViewportSize({ width: opts.viewport.width, height: h });
      await p.waitForTimeout(400);
      await p.screenshot({ path: `${OUT}${kind}/${name}.jpg`, type: 'jpeg', quality: 80 });
      await p.setViewportSize(opts.viewport);
    }
    if (kind === 'mobile') { await p.goto(BASE + '/'); await p.click('.header__toggle'); await p.screenshot({ path: `${OUT}mobile/22-menu-open.jpg`, type: 'jpeg', quality: 80 }); }
  }
  console.log(errs.join('\n') || 'no page errors');
  await b.close();
})();
