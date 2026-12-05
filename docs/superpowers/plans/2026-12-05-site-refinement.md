# Site Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the Pune Camp Next Gen site from a styled prototype into a launch-ready club site. Remove liquid glass and italics, fix the home highlight boxes, show "Join us" only where it belongs, give every avenue a real page, and add the basics a public site needs.

**Architecture:** Next.js 16 App Router, static pages. All content lives in `data/club.js` and `data/rotary.js`; pages are server components; `components/header.jsx`, `components/form.jsx` and `components/motion.jsx` are the only client components. Photos become `next/image` and render only when the file exists in `public/images`, checked at build time. Checks are `node --test` unit tests plus one Playwright page-check script run against the production build.

**Tech Stack:** Next.js 16.5, React 19.3, plain CSS (`app/globals.css`), `@fontsource-variable/manrope`, Node test runner, the preinstalled Playwright and Chromium.

**Spec:** this plan's "Findings" section below: the user's request of 2026-12-05 plus an audit of the live build, the Khopoli site and Rotary's brand and website guidance.

## Findings (what the audit found and what we decided)

| # | Finding | Decision |
|---|---|---|
| F1 | User dislikes the liquid glass. Glass appears on 10 CSS rules and in `site.jsx`, `form.jsx`, `motion.jsx` and `rotary-information`. | Remove all of it. Use solid panels in the existing palette and square corners, like the original design. |
| F2 | User forbids italics. Cormorant Garamond italic is on every `<em>`. | Remove the font and the dependency. `<em>` returns to Manrope, upright, cream (light sections `#9a6a32`). |
| F3 | Home highlight boxes look scattered. They are 4 unrelated tiles at uneven widths (196/410/338/390). Two of them are empty brown gradients until photos exist. The "next meeting" card repeats the first Upcoming event directly below it. | Replace them with 3 equal tiles: quote, photo or video, who-we-are. The photo tile appears only when its photo exists. Delete the next-meeting card. Move the marquee off the hero's edge to below Upcoming. |
| F4 | "Join us" sits on every page: the header link and faces, the mobile hero button, and the closing band on 12 pages. | Show the join cluster and closing band on the home page only. Inner pages end on their own content. The footer keeps a quiet "Become a member" link. |
| F5 | Avenue pages show only the director's name and a list of events. | Give every avenue an intro, focus areas, signature initiatives, a team, the year's aim, initiatives, an enquiry form and links to the previous and next avenue. |
| F6 | Photos are CSS backgrounds. Missing files cause 404 spam, and real files will ship unresized. | Add `imageExists()` and a `next/image`-based `Photo` component. |
| F7 | Rotary Brand Center: a club's logo must be the Rotaract Masterbrand Signature plus the club name, built from Brand Center templates, in the header and footer. The asterisk is a placeholder. | Use `public/images/logos/club-logo.svg` when present; keep the asterisk as the fallback until the club downloads the official logo. |
| F8 | Muted text `#8f8780` on white is 3.53:1 and fails WCAG AA (4.5:1). | Muted text on light backgrounds becomes `#6f6861` (5.48:1 on white). |
| F9 | Long pages have no navigation after the top. The phone team page is about 12,700px tall, with one member per row. | Add a compact sticky header after scrolling. The phone team grid becomes 2 columns. |
| F10 | Missing basics that Khopoli has: sitemap, robots, icon, link-preview image, structured data and descriptions on 14 of 17 pages. Forms have no spam guard. | Add them. Add a honeypot field and copy Khopoli's Google Sheets setup guide. |
| F11 | Rotary's website guidance says visitors should understand who you are and what to do within 5 seconds. Menu labels like "Concierge" and "Service" slow that down. | Plain menu labels; page titles keep the luxury voice. |
| F12 | Numbered "01, 02" tiles appear on every card list. | Numbers only on ordered lists (the Join commitments). |

Not doing (YAGNI): an admin/CMS, the AI assistant, analytics, an add-to-calendar file, blog pagination or a newsletter. Each is a later, separate request if the club wants it.

## Global Constraints

- No `backdrop-filter`, no `.glass` class and no "glass" in any file under `app/` or `components/`.
- No italic type anywhere: no `font-style: italic`, no `Cormorant`, no `@fontsource/cormorant-garamond` in `package.json`.
- Fonts: Manrope only (`@fontsource-variable/manrope`).
- Palette (unchanged): `--ink #1c1918`, `--black #0d0b0a`, `--cream #efe3c6`, `--tile #ece0c2`, `--paper #fff`; muted on dark `#8f8780`; muted on light `#6f6861`; accent on light `#9a6a32`.
- Square corners: `border-radius: 0` on panels, cards and forms. Circles stay round: avatars, social buttons, play button.
- `JoinBand` and the join faces render only on `/`.
- Every motion rule stays inside the existing `prefers-reduced-motion` switch-off.
- Content marked `SAMPLE` stays marked; new sample content is marked `SAMPLE` too.
- Commits end with the session's attribution lines.

## Review Focus

1. **The club adds real photos later.** They appear on the next deploy with no code change, and nothing 404s before then. Task 2 tests `imageExists`; Task 10 checks that no URL is requested more than 3 times.
2. **An avenue with no events yet** (`public-image`, `dei`, `public-relations`, `international-service` today) shows "being planned" text, not an empty section. Task 5 test plus a page check.
3. **A 320px phone:** no sideways scroll on any page (the strip, the 2-column team grid and long names). Task 10 page check at 320px.
4. **A visitor using reduced motion** still gets the compact sticky header and sees every scroll-revealed element. Task 7 page check with `reducedMotion: 'reduce'`.
5. **Autofill or a password manager fills a hidden field.** Real people must not be blocked as spam: the honeypot has an unusual name, `autocomplete="off"` and `tabIndex={-1}`. Task 9 test.

---

### Task 1: Guard tests, a page-check script, and removing liquid glass and italics

**Files:**
- Create: `data/guard.test.mjs`
- Create: `scripts/check-pages.cjs`
- Modify: `package.json` (remove `@fontsource/cormorant-garamond`; add script `"check:pages": "node scripts/check-pages.cjs"`)
- Modify: `app/layout.jsx` (remove the Cormorant import)
- Modify: `app/globals.css` (the `em` rule; delete the "Liquid glass" block, `.btn--glass`, `.play` backdrop rules and `.header.is-open` blur; `.stats`, `.stats__item`, `.form`, `.leader__theme`, `.pane` become solid)
- Modify: `components/site.jsx` (`Stats`, `LeaderMessage`, `JoinBand`: drop `glass` classes)
- Modify: `components/form.jsx` (`className="form"`)
- Modify: `app/rotary-information/page.jsx` (`pane` without `glass`)
- Modify: `components/motion.jsx` (remove `--gx`/`--gy` shine; tilt selector loses `.glass`)

**Interfaces:**
- Produces: `scripts/check-pages.cjs` exports nothing. It reads `BASE` (default `http://localhost:3100`) and runs named checks over `ROUTES` (all 21 static routes plus one slug per dynamic route) at widths 1440, 390 and 320. It prints `PASS name` or `FAIL name: detail` and exits non-zero on any failure. Later tasks add checks to its `CHECKS` array: `{ name: string, widths?: number[], run: (page, route, width) => Promise<string|null> }`, where a returned string is the failure detail.

- [ ] **Step 1: Write the failing guard tests** in `data/guard.test.mjs`. They read files with `fs` and walk `app/` and `components/` recursively for `.jsx` and `.js` files.
  - `test('no liquid glass')`: `globals.css` matches neither `/backdrop-filter/` nor `/\.glass\b/`; no source file under `app/` or `components/` matches `/glass/i`.
  - `test('no italic type')`: `globals.css` matches neither `/italic/i` nor `/Cormorant/`; `package.json` dependencies have no key `@fontsource/cormorant-garamond`; `app/layout.jsx` doesn't match `/cormorant/i`.
- [ ] **Step 2: Run** `npm test`. Expected: both new tests FAIL.
- [ ] **Step 3: Write `scripts/check-pages.cjs`** with two checks. `no-page-errors`: zero `pageerror` events. `no-glass-or-italic`: no element has a computed `backdropFilter` other than `none`, and no element that directly contains non-whitespace text has a computed `fontStyle` of `italic`. The text condition matters because the empty `<i>` in today's `Avatar` is italic by default. Before checking, scroll each page to the bottom and back so lazy content renders.
- [ ] **Step 4: Remove glass and italics.** In the CSS: the `em` rule becomes `font-style: normal; color: var(--cream)`, with no font-family and no size change. The stats band gets `background: var(--ink)` and no photo. Each stat gets `border-top: 1px solid rgba(255,255,255,.14); padding: 28px 0`, with the number in `--cream`. The form gets `background: #24201e; border: 1px solid rgba(255,255,255,.12)`. `.leader__theme` becomes a static caption under the photo on `--black`. `.pane` gets `background: var(--black)`. The join band's second button becomes an outline: `border: 1px solid var(--cream); color: var(--cream); background: none`. The phone menu sheet gets `background: var(--ink)`. The play button is solid cream at every width. Then `npm uninstall @fontsource/cormorant-garamond`.
- [ ] **Step 5: Verify.** Run `npm test`, expect all pass. Run `npm run lint && npm run build`, expect no errors. Then start the server (`npm start -- -p 3100 &`) in the same shell as `npm run check:pages`; expect `PASS` for both checks.
- [ ] **Step 6: Commit** with the message "Remove liquid glass and italic type; add guard tests and page checks".

### Task 2: Photos that exist, or a clean fallback

**Files:**
- Create: `lib/images.js`, `lib/images.test.mjs`
- Modify: `components/site.jsx` (`Photo`), `components/avatar.jsx`, `app/globals.css` (`.photo`: gradient only, no `--img`)
- Modify: `package.json` test script: `"node --test data/*.test.mjs lib/*.test.mjs"`

**Interfaces:**
- Produces: `imageExists(src: string): boolean`, a server-only check under `public/images`. `Photo({ src, className?, label?, sizes = '100vw', priority = false, children? })` renders a `next/image` with `fill` and `object-fit: cover` when the file exists, otherwise the gradient `div` with no image request. `Avatar({ member, className })` shows a `next/image` when `team/<memberSlug>.jpg` exists, otherwise the initials. Both are server-only, so the client `Header` must not render `Avatar` (Task 4 moves `JoinFaces`).

- [ ] **Step 1: Write failing tests** in `lib/images.test.mjs`:
  - `imageExists('logos/rotaract-district-3131.png') === true`
  - `imageExists('hero.jpg') === false`
  - `imageExists('../package.json') === false`
  - `imageExists('/etc/passwd') === false`
  - `imageExists('') === false`
- [ ] **Step 2: Run** `npm test`. Expected: FAIL, module not found.
- [ ] **Step 3: Implement** `lib/images.js`. Reject `src` that is empty, starts with `/`, or contains `..`. Otherwise return `fs.existsSync(path.join(process.cwd(), 'public', 'images', src))`. Then rewrite `Photo` and `Avatar` to the interfaces above, passing `alt={label ?? ''}`.
- [ ] **Step 4: Add a page check.** `no-repeated-requests`: no URL is requested more than 3 times during a page visit.
- [ ] **Step 5: Verify.** Run `npm test` and expect a pass; run lint, build and `check:pages` and expect all PASS.
- [ ] **Step 6: Commit** with the message "Photos render via next/image only when the file exists".

### Task 3: Home highlights, rebuilt as 3 equal tiles

**Files:**
- Modify: `app/page.jsx`, `components/site.jsx` (delete `NextMeetingCard`; `Marquee` unchanged), `app/globals.css` (`.strip`, `.testimonial*` and `.card-white*` replaced by `.strip__tile`, `.strip__quote`, `.strip__media`, `.strip__intro`), `scripts/check-pages.cjs`

**Interfaces:**
- Consumes: `Photo`, `imageExists` (Task 2).

- [ ] **Step 1: Add a failing page check.** `home-strip-even` runs at width 1440 on `/` only. Every child of `.strip` has the same width and height within 2px, and there are 2 or 3 children. The check also fails if `.card-white` or `.testimonial` still exists.
- [ ] **Step 2: Run** `check:pages`. Expected: FAIL `home-strip-even`.
- [ ] **Step 3: Implement** the tiles in this order:
  - **Quote** (`.strip__quote`, `--black` background): `QuoteMark`, `quote.text`, then a `<footer>` reading "Service Above Self · Rotary motto".
  - **Media** (`.strip__media`): `Photo src="together.jpg"` with the play link when `club.videoUrl` is set. Rendered only if `imageExists('together.jpg')`.
  - **Who we are** (`.strip__intro`, `--paper` background): eyebrow "Who we are", heading "A circle of young leaders in Pune", the first sentence of `club.intro`, and a `link-arrow` "Our story" pointing to `/about`.

  CSS from 900px up: `grid-auto-flow: column; grid-auto-columns: 1fr; min-height: 320px`. Each tile has padding `40px var(--pad)` and is a flex column with `justify-content: space-between`. On phones the tiles stack, and the media tile is `aspect-ratio: 16/10`. Move `<Marquee />` to after `<EventList>`.
- [ ] **Step 4: Verify.** Run `check:pages`; expect all PASS.
- [ ] **Step 5: Commit** with the message "Home highlights: three even tiles, no duplicate meeting card".

### Task 4: "Join us" only on the home page

**Files:**
- Modify: `components/header.jsx` (remove `.header__join` and `JoinFaces` from the header), `components/site.jsx` (move `JoinFaces` here, as a server component), `app/page.jsx` (hero gets `.hero__join`, holding the "Join us ↗" link and `JoinFaces`, bottom-right on desktop and under the subline on phones), `app/globals.css`
- Modify: remove `<JoinBand />` and its import from `app/about`, `app/avenues`, `app/avenues/[slug]`, `app/blog/[slug]`, `app/district-3131`, `app/events`, `app/events/[slug]`, `app/faqs`, `app/gallery`, `app/rotary-information` and `app/teams`
- Modify: `data/guard.test.mjs`, `scripts/check-pages.cjs`

**Interfaces:**
- Produces: `JoinFaces()` exported from `components/site.jsx`. `components/header.jsx` no longer exports it.

- [ ] **Step 1: Write failing tests.** Guard test `join only on home`: among files under `app/`, only `app/page.jsx` matches `/<JoinBand/`, and `components/header.jsx` doesn't match `/header__join|JoinFaces/`. Page check `join-only-home`: `.join-band` and `.faces` exist on `/` and on no other route.
- [ ] **Step 2: Run** `npm test` and `check:pages`. Expected: both FAIL.
- [ ] **Step 3: Implement** the file changes listed above. On inner pages, the last section sits directly on the footer.
- [ ] **Step 4: Verify.** Expect `npm test`, the build and `check:pages` to PASS.
- [ ] **Step 5: Commit** with the message "Join call-to-action only on the home page".

### Task 5: Full avenue pages

**Files:**
- Modify: `data/club.js` (avenue fields and two helpers), `data/club.test.mjs`, `app/avenues/[slug]/page.jsx`, `app/globals.css` (`.avenue-facts`, `.signature`, `.avenue-nav`)

**Interfaces:**
- Produces, in `data/club.js`:
  - Each avenue gains:
    - `intro: string[]` (2 paragraphs)
    - `aim: string` (the year's goal, one line)
    - `focusAreas: { title, body }[]` (3)
    - `signature: { name, body }[]` (1 or 2)
    - `team: { name, role }[]` (2 or 3 people besides the director, marked SAMPLE; roles like "Avenue Chair" or "Avenue Member")
  - `avenueTeam(avenue): { director: Member | undefined, members: { name, role }[] }`, where `director` is the member of `allMembers` whose `role === avenue.lead`.
  - `avenueEvents(avenue, now = Date.now()): { upcoming: Event[], past: Event[] }`, filtered on `e.avenue === avenue.name`, upcoming soonest first and past newest first.
- Consumes: `MemberGrid`, `Cards`, `EventList`, `Form`, `Section`, `PageHero`.

- [ ] **Step 1: Write failing tests** in `data/club.test.mjs`:
  - `every avenue is complete`: for each avenue, `intro.length >= 2`, `focusAreas.length === 3`, `signature.length >= 1`, `team.length >= 2`, `aim` is a non-empty string, and `avenueTeam(a).director` is defined.
  - `avenue team names are unique`: there are no duplicate names in `[director, ...members]`.
  - `avenueEvents splits an avenue's events`: for `community-service` with `now = Date.parse('2026-12-22T12:00:00+05:30')`, `upcoming` holds `['winter-clothes-drive']` and `past[0].slug === 'blood-donation-drive'`.
  - `an avenue with no events`: `avenueEvents(public-image)` returns `{ upcoming: [], past: [] }`.
- [ ] **Step 2: Run** `npm test`. Expected: FAIL.
- [ ] **Step 3: Add the data** for all 7 avenues, written in the site's voice and marked SAMPLE, and implement both helpers.
- [ ] **Step 4: Rebuild the page.** Sections in order:
  1. `PageHero`: eyebrow `focus`, title `name`, lead `text`.
  2. A split section with the `intro` prose and a `dl.avenue-facts` showing Director (name), The year's aim (`aim`), Initiatives this year (count of upcoming plus past), and Next (the first upcoming event's date and linked title, or "Being planned").
  3. `Section` "Focus" with `Cards items={focusAreas}`.
  4. `Section` "Signature initiatives" with `ul.signature` of name and body.
  5. `Section` "The avenue team" with `MemberGrid` of the director first, then the members.
  6. `EventList` "Upcoming", or the text "New initiatives for this avenue are being planned." when there are none.
  7. `EventList` "Seasons past", only when `past` has entries.
  8. A split section with `Form` titled `Work with ${name}`, subject `Avenue: ${name}`, and fields `PERSON_FIELDS.slice(0, 2)` plus a required `message` with `rows: 4`.
  9. `nav.avenue-nav` linking to the previous and next avenue, wrapping around.
- [ ] **Step 5: Add a page check.** `avenue-complete` runs on `/avenues/community-service` and `/avenues/public-image`: `.avenue-facts`, `.signature li`, at least 3 `.team li`, a `form`, and 2 links in `.avenue-nav`.
- [ ] **Step 6: Verify.** Expect `npm test`, lint, the build and `check:pages` to PASS.
- [ ] **Step 7: Commit** with the message "Avenue pages: intro, aims, focus, signature initiatives, team, enquiry".

### Task 6: Design refinements: contrast, cards, team grid, menu labels

**Files:**
- Modify: `app/globals.css`, `components/site.jsx` (`Cards` default `numbered = false`), `app/join/page.jsx` (`Cards numbered`), `data/club.js` (`NAV` labels), `scripts/check-pages.cjs`

- [ ] **Step 1: Add failing page checks.**
  - `contrast-light-muted`: on `/`, `.upcoming__light .event__time` has computed color `rgb(111, 104, 97)`.
  - `cards-unnumbered`: `.card .tile` count is 0 on `/` and `/avenues`, and 3 on `/join`.
  - `team-two-up`: at width 390 on `/teams`, the first two `.team li` share the same `offsetTop`.
- [ ] **Step 2: Run** `check:pages`. Expected: those 3 FAIL.
- [ ] **Step 3: Implement.**
  - Muted text on light backgrounds becomes `#6f6861`: `.upcoming__light .event__time`, `.section--light .section__lead`, `.section--light .card p`, `.team__role` and `.post-card p`.
  - `.team` gets `grid-template-columns: repeat(2, 1fr)` below 640px, and `.team__bio` gets `font-size: 14px`.
  - `NAV` labels become About, Avenues, Events, Journal and Contact. Footer group titles and page titles keep their current wording.
- [ ] **Step 4: Verify.** Expect `check:pages` to PASS.
- [ ] **Step 5: Commit** with the message "Readable muted text, numbers only on ordered lists, 2-up team on phones, plain menu labels".

### Task 7: Compact sticky header

**Files:**
- Modify: `components/header.jsx`, `app/globals.css`, `scripts/check-pages.cjs`

**Interfaces:**
- Produces: `Header` toggles the class `header--compact` when `scrollY > 160`, using a passive scroll listener and the existing `is-open` menu state.

- [ ] **Step 1: Add a failing page check.** `sticky-header` runs at widths 1440 and 390 on `/teams`, plus a second pass with `reducedMotion: 'reduce'`. After `scrollTo(0, 2000)` and a 300ms wait, `.header` has `header--compact`, computed `position: fixed`, and `getBoundingClientRect().top === 0`.
- [ ] **Step 2: Run** `check:pages`. Expected: FAIL.
- [ ] **Step 3: Implement** `.header--compact`:
  - `position: fixed; inset: 0 0 auto; height: 68px; padding: 0 var(--pad); align-items: center; background: rgba(28,25,24,.96); border-bottom: 1px solid rgba(255,255,255,.08)`.
  - Logo star at 32px.
  - From 900px up, `.header__side` becomes a horizontal row with `nav ul { display: flex; gap: 28px; margin: 0 }` and no socials.
  - Below 900px, only the logo and the menu button.
  - It slides down with `@keyframes` inside the motion section, so reduced-motion visitors get it without the slide.
- [ ] **Step 4: Verify.** Expect `check:pages` to PASS.
- [ ] **Step 5: Commit** with the message "Compact sticky header after scrolling".

### Task 8: SEO, sharing and the official club logo

**Files:**
- Create: `app/sitemap.js`, `app/robots.js`, `app/icon.svg` (the star in cream on an `#1c1918` square), `app/opengraph-image.jsx`, `data/seo.test.mjs`
- Modify: `data/club.js` (export `SITE_URL`, moved from `app/layout.jsx`), `app/layout.jsx` (Organization JSON-LD; pass `hasClubLogo={imageExists('logos/club-logo.svg')}` to `Header`), `components/header.jsx` (`Logo` shows `<img src="/images/logos/club-logo.svg" alt={club.name}>` when `hasClubLogo`), the `Footer` in `components/site.jsx` (same), and every `page.jsx` missing `metadata.description`

**Interfaces:**
- Produces: `SITE_URL: string` from `data/club.js`. `sitemap(): { url: string, lastModified?: Date }[]`. `Header({ hasClubLogo: boolean })`.

- [ ] **Step 1: Write failing tests** in `data/seo.test.mjs`:
  - `sitemap(): every url starts with SITE_URL`.
  - The sitemap includes `${SITE_URL}/avenues/community-service`, `${SITE_URL}/events/club-assembly` and `${SITE_URL}/blog/why-next-gen`.
  - Its length equals `17 + avenues.length + events.length + posts.length`.
  - No url ends in `/missing-page`.
- [ ] **Step 2: Run** `npm test`. Expected: FAIL.
- [ ] **Step 3: Implement.**
  - `sitemap`, built from a static route list plus the avenue, event and post slugs.
  - `robots`, returning `{ rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_URL}/sitemap.xml` }`.
  - `opengraph-image`, a 1200×630 `ImageResponse` with an `#1c1918` background, the club name in cream at 64px and the headline as plain text, with no italics.
  - JSON-LD `{ '@type': 'Organization', name, url: SITE_URL, email, sameAs: [the non-empty social links], parentOrganization: { '@type': 'Organization', name: 'Rotary International' } }`.
  - A one-sentence `description` for each page that lacks one.
- [ ] **Step 4: Add a page check.** `meta-description`: every route has a non-empty `meta[name=description]`.
- [ ] **Step 5: Verify.** Expect `npm test`, the build and `check:pages` to PASS, and `curl localhost:3100/sitemap.xml` to list the event URLs.
- [ ] **Step 6: Commit** with the message "Sitemap, robots, icon, share image, structured data, official logo slot".

### Task 9: Forms: spam guard and Google Sheets setup

**Files:**
- Create: `lib/forms.js`, `lib/forms.test.mjs`, `GOOGLE-SHEETS-SETUP.md` (copied from the Khopoli repo, with the club name and form names changed)
- Modify: `components/form.jsx`

**Interfaces:**
- Produces: `HONEYPOT = 'company_website'` and `isSpam(data: Record<string, string>): boolean`, which is true when `data[HONEYPOT]` has any non-whitespace text.

- [ ] **Step 1: Write failing tests:**
  - `isSpam({ company_website: '' }) === false`
  - `isSpam({ company_website: '   ' }) === false`
  - `isSpam({ company_website: 'http://x' }) === true`
  - `isSpam({ name: 'A' }) === false`
- [ ] **Step 2: Run** `npm test`. Expected: FAIL.
- [ ] **Step 3: Implement.** `lib/forms.js`. In `Form`, render a hidden `<input name={HONEYPOT} tabIndex={-1} autoComplete="off" aria-hidden="true">` inside a wrapper with `position:absolute; left:-9999px`. On submit, if `isSpam(data)`, show the normal thank-you message and send nothing. Remove `HONEYPOT` from the data before sending.
- [ ] **Step 4: Verify.** Expect `npm test` and the build to PASS.
- [ ] **Step 5: Commit** with the message "Form honeypot and Google Sheets setup guide".

### Task 10: Content checklist, screenshots and final verification

**Files:**
- Create: `docs/CONTENT-CHECKLIST.md`, `scripts/screens.cjs` (the screenshot script used so far: scroll each page, wait 2600ms, enlarge the window to the page height, save JPEG at quality 80 to `docs/screens/{desktop,mobile}/NN-route.jpg`)
- Modify: `scripts/check-pages.cjs`, `README.md` (pages table: avenues; "Not carried over"; the Motion line loses "glass"), `public/images/README.md` (add `logos/club-logo.svg`)

- [ ] **Step 1: Add a page check.** `no-sideways-scroll` runs at width 320 on every route: `document.documentElement.scrollWidth <= innerWidth`.
- [ ] **Step 2: Run** `check:pages`, and fix any route that fails in the CSS rule of the overflowing element.
- [ ] **Step 3: Write `docs/CONTENT-CHECKLIST.md`.** One checkbox per item the club must supply:
  - the official club logo from Brand Center
  - `hero.jpg`, `member.jpg` and `together.jpg`
  - team photos and real names
  - real events
  - avenue aims and teams
  - email, phone, club ID and charter date
  - social links and the video link
  - the form endpoint
  - stories and reviews with consent

  Each item names the file or the `data/club.js` field it replaces.
- [ ] **Step 4: Final verification.** Run `npm run lint && npm test && npm run build`, then `check:pages` against `npm start`. Expect zero failures. Run `node scripts/screens.cjs` and confirm 43 files were written.
- [ ] **Step 5: Commit and push** with the message "Content checklist, screenshot script, refreshed screenshots", then `git push origin claude/wizardly-bohr-m1led0`.
