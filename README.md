# Rotaract Club of Pune Camp Next Gen — website

Built with Next.js, the same stack as the Khopoli club site.

- **Design:** dark, warm, editorial: a full-bleed photo hero with a light headline, a four-tile highlights strip (photo, quote, video, next meeting) and an "Upcoming" event list with date tiles. Font: Manrope.
- **Content:** everything lives in **`data/club.js`**. Items marked `SAMPLE` are placeholders: replace them before going live.
- **Photos:** see `public/images/README.md`.
- **Previews:** `docs/preview-desktop.png`, `docs/preview-mobile.png` (before real photos are added).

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
   | `NEXT_PUBLIC_FORM_ENDPOINT` | A Formspree/Getform URL. Without it, the Join form opens the visitor's email app addressed to the club |

## Pages

| URL | Page |
|---|---|
| `/` | Home: hero, highlights strip, upcoming events |
| `/about` | Club facts and team |
| `/projects` | Serve: the seven avenues |
| `/events` | Upcoming and past events. Past events move down by themselves (pages refresh hourly) |
| `/join` | Membership form |

## Editing common things

- **Add an event:** add `{ date: 'YYYY-MM-DD', title, time, place }` to `events` in `data/club.js`.
- **Social buttons:** fill `club.social` in `data/club.js`; an empty link hides its button.
- **Headline:** `club.headline` — each line is `[plain words, cream-coloured words]`.
