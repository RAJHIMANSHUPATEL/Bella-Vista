# Bella Vista — Implementation Plan

Source of truth: `BIBLE.md`. This plan is the build order. Do not start a later phase until the current phase’s **exit** is true. If a feature is not in the bible, it is not in this plan.

**Stack:** Vite + React + JavaScript + Tailwind + React Router. No Next.js. No TypeScript. No backend.

**Clock:** ~23–30 focused hours → 3 hard days or 4 easier days.

---

## How to use this

1. Complete phases in order.
2. Each phase has an exit check. If it fails, do not move on.
3. Visual polish is Phase 7, not “as you go,” except Home must be readable on a phone when it first ships.
4. Freeze the menu copy in Phase 3. Do not rewrite dishes in Phase 7.

---

## Phase 0 — Scaffold

**Goal:** An empty SPA that runs, routes, and matches the folder shape.

**Work:**

- Vite React (JS) app in `bella-vista/`
- Tailwind v4 or v3 (whichever is current and stable for Vite)
- React Router with `BrowserRouter`
- Placeholder pages for every bible route
- `@fontsource` (or Google Fonts) for Fraunces + DM Sans
- CSS variables for cream, charcoal, terracotta, olive
- Header (wordmark + nav + Reserve) and Footer (demo disclosure)
- SPA rewrite notes in README for Vercel (`rewrites` to `index.html`) or Netlify `_redirects`

**Exit:**

- `npm run dev` shows the chrome on `/`
- Every path in the bible renders a heading
- Refresh on `/menu` does not 404 in dev
- No TypeScript files exist

---

## Phase 1 — Design tokens and `Image`

**Goal:** The visual language exists before pages are filled.

**Work:**

- Tailwind theme: colors, font families, container widths
- `src/styles/motion.css`: 150–250ms hover, smooth scroll
- `src/components/Image.jsx`: `srcset`, WebP + JPEG fallback, lazy vs eager, width/height
- `src/data/restaurant.js`: name, address, phone, hours, chef, socials (from bible)
- `src/data/hours.js`: helpers for “open today,” closed Mondays, lunch vs dinner

**Exit:**

- One test usage of `Image` on Home does not layout-shift
- Tokens are used in Header/Footer (no one-off hex in those files)

---

## Phase 2 — Home

**Goal:** The first Upwork screenshot.

**Work:**

- Full-bleed hero + overlay + tagline
- CTAs: Reserve, View menu
- Hours/location strip with today highlighted
- Three dish preview cards (can use stub dishes until Phase 3, then wire real data)
- About teaser, gallery thumbs (placeholders OK), closing reserve band
- Mobile: 390px, readable hero type, 44px Reserve tap target

**Exit:**

- Home looks like a restaurant, not a Tailwind landing template
- Hero is the only eager image
- Primary path to `/reserve` is obvious on a phone

---

## Phase 3 — Menu data + Menu page

**Goal:** The site stops looking fake.

**Work:**

- `src/data/menu.js` — full counts and price bands from the bible
- `DietaryIcons.jsx` — vegan / vegetarian / gluten-free, icon + text
- Category sections + sticky scroll-spy chips
- Desktop hover, mobile expand
- Swap Home “tonight” cards to real menu items

**Exit:**

- Counts: 8 starters, 6 pasta, 6 mains, 5 desserts, ≥10 drinks
- No placeholder names
- Dietary tags readable without color
- Menu usable on a phone (chips + prices aligned)

---

## Phase 4 — Reservation engine

**Goal:** The product exists even if the page is still ugly.

**Work:**

- `src/lib/reservations.js`
  - Slot generation from hours rules
  - 40-cover capacity, party size subtracts
  - Seeded limited/unavailable slots
  - `localStorage` read/write
  - ID `BV-XXXX`
  - Reject Monday, past dates, party 9+, over-capacity
- US phone mask `(XXX) XXX-XXXX`
- No React in this module — plain JS, easy to reason about

**Exit:**

- From the console or a tiny throwaway UI, a booking writes to `localStorage` and a second booking of the same slot sees reduced remaining covers
- A party of 6 cannot take a 4-cover remainder

---

## Phase 5 — Reserve UI + confirmation

**Goal:** Home → booked in under 60 seconds.

**Work:**

- `/reserve` stepped one-pager: size → date → slots → guest info → review
- Slot grid: available / limited / full
- 9+ party: show phone, block submit
- `/reserve/confirmed`: ID, details, address, `.ics` download
- Empty confirmation state redirects to `/reserve`
- Per-route document titles

**Exit:**

- Full path on a 390px viewport in one minute
- Refresh still shows the taken slot
- At least one seeded full slot and one limited slot are visible on a typical dinner date
- No “we emailed you”

---

## Phase 6 — Gallery, About, Contact

**Goal:** Remaining routes are real pages, not stubs.

**Work:**

- Gallery: 12–16 images, All / Food / Room, lightbox, one scroll motion
- About: second-location copy, chef bio + quote + photo
- Contact: Maps embed (184 N 8th Street), hours table, `tel:`, demo form + “not delivered” note
- Source and convert Unsplash images to WebP; credit in README

**Exit:**

- Every nav item is a finished page
- Lightbox opens/closes with keyboard (Esc) and does not trap scroll incorrectly
- Contact form shows success without a network call

---

## Phase 7 — Motion, SEO, performance, deploy

**Goal:** Definition of done in the bible.

**Work:**

- Hover/parallax only where the bible allows (do not add more)
- JSON-LD Restaurant on Home (and Menu if cheap)
- Open Graph image
- Favicon, meta descriptions
- Image pass: dimensions, lazy vs eager, no oversized hero
- Vercel or Netlify deploy + SPA fallback
- README: run instructions, stack, demo disclosure, Unsplash credits
- Phone QA: all routes, booking, chips, map
- 30–40s Loom of the booking flow (local, not committed)

**Exit:**

- Live URL
- Bible §12 definition of done is true
- No console errors on the happy path

---

## Day map (if building in 4 days)

| Day | Phases | Outcome |
|-----|--------|---------|
| 1 | 0, 1, 2, start 3 | App + Home + menu structure |
| 2 | Finish 3, 4, 5 | Menu complete + booking works |
| 3 | 6 | Gallery, About, Contact |
| 4 | 7 | Polish, deploy, recording |

If a day slips, cut gallery motion and extra drink copy before cutting slot logic or mobile Home.

---

## Explicitly not in this plan

- Admin dashboard
- Accounts
- Next.js migration
- TypeScript migration
- Real email
- CMS

Those are either bible non-goals or the clinic project.

---

## First command when implementation starts

From `bella-vista/`, scaffold Vite React (JS), install Tailwind + React Router + fontsource, then implement Phase 0 until the exit check passes.
