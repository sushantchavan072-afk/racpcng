# Content checklist before launch

Everything on the site marked `SAMPLE` in `data/club.js` is hypothetical. Tick each item once the club's real content is in.

## Brand

- [ ] **Official club logo.** Download the Rotaract Masterbrand Signature with "Pune Camp Next Gen" from Rotary's Brand Center (brandcenter.rotary.org) and save it as `public/images/logos/club-logo.svg`. It replaces the star in the header and footer automatically.

## Photos (`public/images/`, see its README)

- [ ] `hero.jpg`: the home page hero and closing band
- [ ] `together.jpg`: members working together (home tile, About page, journal)
- [ ] `member.jpg`: a portrait of a member (gallery)
- [ ] `team/<name>.jpg`: one portrait per team member, named after them
- [ ] `events/<slug>.jpg`: one photo per event, named after its `slug`

## Club facts (`data/club.js`)

- [ ] `club.email`, `club.phone`, `club.clubId` and `club.charteredOn`
- [ ] `club.meetingPlace` and `club.mapUrl`
- [ ] `club.social` links (X, Facebook, Instagram) and `club.videoUrl`
- [ ] `clubFacts` and `stats` (charter year, member count)

## People (`data/club.js`)

- [ ] `coreMembers`, `boardOfDirectors` and `chairpersons`: real names, roles and bios
- [ ] Each avenue's `team`: the chairs and members working with its director

## Avenues (`data/club.js`, `avenues`)

- [ ] Each avenue's `intro`, `aim`, `focusAreas` and `signature` initiatives, agreed with its director

## Events and stories (`data/club.js`)

- [ ] `events`: real dates, places, times, summaries and reports
- [ ] `posts`: real journal stories, with each author's approval
- [ ] `reviews` and `quote`: real words, with written consent to publish
- [ ] `gallery`: captions for the real photos

## Forms

- [ ] Set `NEXT_PUBLIC_FORM_ENDPOINT` on the host (follow `GOOGLE-SHEETS-SETUP.md`), redeploy, and send one test through every form
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the live address so the sitemap and link previews point to it
