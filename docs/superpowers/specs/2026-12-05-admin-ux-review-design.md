# Admin Portal: UI/UX review and fixes

**Why:** the board uses the Admin Portal on phones as much as on computers. It must read clearly, look like one product, and never feel broken.

**How it was reviewed:** every section (Overview, Events and the event editor, Team, Members with Dues and Join requests, Gallery, Reviews, Finance with Budgets, Reimbursements and the Add menu, Club details) on a 1360px desktop and an iPhone 13, using the club's real content. An automated scan flagged light-theme leftovers and any text below 3:1 contrast.

## Findings and fixes

| # | Where | Problem | Fix |
|---|---|---|---|
| 1 | Phone, every section | Content touches both screen edges (no side margin) | 16px side margin on the content |
| 2 | Phone: Events filters, Finance tabs, Members tabs | Tab rows wrap to a second line, a lone tab on its own row | Keep each row on one line; it scrolls sideways if it doesn't fit |
| 3 | Finance and budgets | Expense amounts in dark red on dark (2.5:1, hard to read); pale pink expense tile and red badges (old light theme) | The portal's soft red (#f0a58c, already used for errors) and a dark red tint for tiles and badges |
| 4 | All forms | Date and dropdown fields are boxed while text fields are underlined | Underline them like the text fields |
| 5 | All forms | Text sits 15px right of its label | Field text lines up with its label |
| 6 | Event editor and other forms | A field beside a taller one (one with a hint) drops 15px below its neighbour | Fields keep label and control together at the top; smaller dropdown arrow |
| 7 | Club details | The on/off switch's knob is dark on grey and barely visible when off | Outlined track with a light knob when off, cream track with a dark knob when on |

## Checked and fine

- Join requests showing "NaN days ago" came from the test data, not the app.
- Empty Team cards in full-page captures are `content-visibility: auto` skipping off-screen cards; they render on scroll.
- The dim, shifted side menu in some captures happens only when the capture tool resizes the window.

## Approaches

The fixes are CSS-only: one block at the end of `app/admin/admin.css` that overrides the older layers. This keeps the earlier Khopoli layers intact and the change easy to review. Rewriting the stylesheet's history of overrides would be cleaner but much riskier for no visible gain.

## Not doing

- No new features or layout changes beyond the fixes above.
- The "Saving isn't switched on" notices only appear without GITHUB_TOKEN; the live site has it.
