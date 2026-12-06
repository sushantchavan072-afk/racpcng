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
   | `ADMIN_PASSWORD` | The board's password for the Admin Portal at `/admin`. Without it the portal stays locked |
   | `GITHUB_TOKEN` | A fine-grained GitHub token with **Contents: read and write** on this repository only. The portal saves by committing to the repo, and Vercel then republishes the site |
   | `GITHUB_REPO`, `GITHUB_BRANCH` | Optional: by default the portal saves to the repository and branch Vercel built from (`sushantchavan072-afk/racpcng`, `main` when run elsewhere) |
   | `FINANCE_KEY` | Optional: a long random secret that encrypts the finance sheet, join requests, the Inbox and reimbursement claims (`data/private/*.enc.json`). Defaults to the admin password; set it so that changing the password never locks the records |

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
| `/reimbursement`, `/admin` | Members' expense claims; the board's Admin Portal |

## Admin Portal (`/admin`)

Ported from the Khopoli site, in this site's ink-and-cream design. After signing in with `ADMIN_PASSWORD`, the board edits events (with the Instagram link), the team, gallery, reviews and club details (the files in `data/content/`), keeps the finance sheet and budgets, sees membership requests from the Join page, reads everything sent from the site's other forms in the **Inbox** (contact, patronage, reviews, board applications, avenue sign-ups; encrypted in `data/private/messages.enc.json`), downloads either as CSV, and settles reimbursement claims sent from `/reimbursement`. Every save is one commit to this repository. The portal and `/reimbursement` are hidden from search engines.

Not carried over from Khopoli: the AI assistant, analytics, a newsletter and blog pagination.

Also included: a custom right-click menu (`components/ui/context-menu.jsx`; text boxes and Shift + right-click keep the browser's own), a sitemap, robots file, icon, link-preview image and structured data; a hidden spam trap on every form; the site's own dropdowns in forms (no browser select menus); on computers, a header whose three page groups open as dropdowns while the mouse rests on them, plus a "Sign in" link to the Admin Portal, shrinking into a bar that stays at the top once you scroll; on phones, a menu button that opens every page in three dropdowns (and Sign in).

**Motion:** a short opening once per visit (`components/intro.jsx`: the club's name types itself out with quiet key clicks, then "Stellar Pursuit" rises in with a soft chime, a few stars gather in the sky and rush to the centre with a bang; sounds are made in the browser and start once the visitor taps, as browsers require; Skip button; never for reduced motion or the Admin Portal); smooth, weighted scrolling (Lenis; mouse and trackpad only, off for touch, reduced motion and the Admin Portal); page transitions; a quiet night sky behind the home headline for the Stellar Pursuit theme (CSS only: slowly drifting stars and one softly glowing star); shooting stars in the home hero's sky only, one on every click or tap there and now and then on their own (`components/shooting-stars.jsx`); reveal-on-scroll, count-up numbers and cursor-tilted cards (`components/motion.jsx` and the Motion part of `app/globals.css`); and a scroll progress line. All of it switches off when the visitor's device asks for reduced motion, and every animation moves only position and opacity (no blur or size changes), so it runs on the graphics chip; `npm run check:pages` fails if one doesn't.

Screenshots of every page, desktop and phone, are in `docs/screens/` (`node scripts/screens.cjs` retakes them against `npm start -- -p 3100`).

**Checks:** `npm test` (data, guards against glass and italics, sitemap, spam trap) and `npm run check:pages` against a running build (no errors, even home tiles, join on home only, full avenue pages, contrast, sticky header, page descriptions, no sideways scroll at 320px).

## Editing common things

- **Add an event:** use the Admin Portal, or add `{ slug, date: 'YYYY-MM-DD', title, venue, avenue, summary, link }` to `data/content/events.json`.
- **Social buttons:** Club details in the Admin Portal, or `social` in `data/content/site.json`; an empty link hides its button.
- **Headline:** `club.headline` — each line is `[plain words, cream-coloured words]`.
