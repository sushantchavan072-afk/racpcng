# Rotaract Club of Pune Camp Next Gen — website

Built with Next.js, the same stack as the Khopoli club site.

- **Voice:** refined and warm, never exclusive (membership stays open to anyone 18+). Accent words are set upright in cream; labels in spaced capitals. No italics anywhere.
- **Design:** dark, warm, editorial: a full-bleed photo hero with a light headline, three even highlight tiles (quote, video, who we are) and an "Upcoming" event list with date tiles. Font: Manrope.
- **Content:** club content lives in **`data/club.js`**; district and Rotary facts in **`data/rotary.js`**. Everything marked `SAMPLE` (team, events, stories, reviews, contact details) is hypothetical: replace it before going live.
- **Photos:** see `public/images/README.md`. Before launch, work through **`docs/CONTENT-CHECKLIST.md`**.

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:3000
npm run lint     # code checks
npm test         # event date checks
npm run build    # production build
```

## Deploy (Vercel, free)

1. Import this repo at https://vercel.com/new. No extra settings are needed.
2. Optional environment variables:

   | Variable | What it does |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | The live address, for link previews (e.g. `https://rotaractpunecampnextgen.org`) |
   | `NEXT_PUBLIC_FORM_ENDPOINT` | A Google Apps Script URL (see `GOOGLE-SHEETS-SETUP.md`) or a Formspree/Getform URL. Without it, every form opens the visitor's email app addressed to the club |

## Pages

Same page structure as the Khopoli club site, in this site's own dark, warm design. Each page has its own layout (statement heroes, an editorial avenue index, a magazine journal, a bento gallery, a step timeline and more), all built from the same palette and type. "Join us" appears on the home page only.

| URL | Page |
|---|---|
| `/` | Home: hero, highlights strip, upcoming events, avenues, numbers, ways to help, reviews, FAQs, call to action |
| `/about`, `/teams` | About the club (values, story, charter facts, core team, Rotary family) and the full team |
| `/avenues`, `/avenues/<slug>` | The seven avenues; each has an introduction, the year's aim, focus areas, signature initiatives, its team, events and an enquiry form |
| `/events`, `/events/<slug>` | Upcoming and past events (past ones move down by themselves; pages refresh hourly), and a page per event with its report |
| `/blog`, `/blog/<slug>` | Stories |
| `/gallery`, `/reviews` | Photos and testimonials (with a form to send one) |
| `/join`, `/bod-application`, `/sponsorship`, `/contact` | Forms: membership, board candidature, sponsorship and general enquiries |
| `/faqs`, `/district-3131`, `/rotary-information` | FAQs, the district and its leaders, Rotary International |
| `/privacy-policy`, `/terms-and-conditions` | Legal pages |

Not carried over from Khopoli: the admin area, finance and reimbursements, the AI assistant, analytics, a newsletter and blog pagination.

Also included: a sitemap, robots file, icon, link-preview image and structured data; a hidden spam trap on every form; and a compact header that stays at the top once you scroll.

**Motion:** page transitions; headline, light-ray and spotlight effects on the hero; a scrolling text band; reveal-on-scroll, count-up numbers and cursor-tilted cards (`components/motion.jsx` and the Motion part of `app/globals.css`); and a scroll progress line. All of it switches off when the visitor's device asks for reduced motion.

Screenshots of every page, desktop and phone, are in `docs/screens/` (`node scripts/screens.cjs` retakes them against `npm start -- -p 3100`).

**Checks:** `npm test` (data, guards against glass and italics, sitemap, spam trap) and `npm run check:pages` against a running build (no errors, even home tiles, join on home only, full avenue pages, contrast, sticky header, page descriptions, no sideways scroll at 320px).

## Editing common things

- **Add an event:** add `{ date: 'YYYY-MM-DD', title, time, place }` to `events` in `data/club.js`.
- **Social buttons:** fill `club.social` in `data/club.js`; an empty link hides its button.
- **Headline:** `club.headline` — each line is `[plain words, cream-coloured words]`.
