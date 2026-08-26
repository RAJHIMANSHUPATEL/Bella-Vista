# Bella Vista — Project Bible

**Product name:** Bella Vista
**Tagline:** A modern Italian bistro in Williamsburg — atmosphere you can feel, a table you can book in under a minute.
**Purpose:** A screenshot-ready restaurant website for an Upwork portfolio. A stranger on a phone can browse the menu and complete a reservation. No dead buttons, no “coming soon.”

This document is the source of truth. If a feature is not in this bible, it is not in the product. If a screen is not listed here, it does not ship.

---

## 1. Why this exists

Upwork hospitality clients hire for looks + “book a table.” Most junior portfolios fail because the menu is fake, the photos are generic, and the reservation form is a contact form.

Bella Vista is the visual / aesthetic portfolio piece: warm, appetite-driven, mobile-first, with a reservation flow that feels booked.

**Upwork portfolio title:**
`Restaurant Website with Table Booking — React, Menu, Gallery & Reservations`

**One-sentence story for proposals:**
“I built a mobile-first Italian bistro site with a real-feeling reservation flow — party size, date, live-looking time slots, and confirmation.”

---

## 2. Brand (locked)

| Field | Value |
|-------|--------|
| Name | Bella Vista |
| Type | Modern Italian bistro, second location |
| First location (story only) | Carroll Gardens, Brooklyn — opened 2018 |
| This location | **Williamsburg, Brooklyn** |
| Address | 184 N 8th Street, Brooklyn, NY 11211 |
| Phone | (718) 555-1840 |
| Email | reservations@bellavista.demo |
| Instagram | @bellavistabk |
| Price band | Neighborhood-upscale, not tasting-menu |
| Closed | **Mondays** |
| Lunch | Saturday & Sunday, 12:00–14:30 |
| Dinner | Tuesday–Sunday, 17:30–21:30 |
| Last seating | 21:30 |
| Slot interval | 30 minutes |
| Party size | 1–8 online; 9+ must call |
| Capacity | 40 covers per slot (party size subtracts from remaining) |

**Voice:** Short, sensory, specific. Wood-fired, not “delicious food.” Never “Item 1 — $9.99.”

**Chef:** Chiara Bellini — born in Bologna, cooked in Rome and Brooklyn, opened the Carroll Gardens room in 2018, this Williamsburg room in 2025.

---

## 3. Product definition

A public marketing + booking site. There is **no staff admin** and **no customer accounts**.

| Who | What they do |
|-----|----------------|
| Guest (phone or desktop) | Feel the room, read the menu, book a table, look at photos, read the story, find hours and the map |

**Guest booking path (definition of the product):**
Home or any page → Reserve → party size → date → time slot → name / phone / email → confirm → confirmation page with reservation ID.

---

## 4. Non-goals (v1)

Do **not** build these. They keep the project unfinished and steal time from polish.

- Next.js, NestJS, TypeScript
- User accounts / “my reservations”
- Staff admin / CMS / owner-editable menu
- Online ordering, cart, payments, deposits
- Real email or SMS
- Backend, database, or API server
- i18n
- Dark mode as a workstream
- Chat widget, AI host, loyalty program
- Native apps

Email copy on confirmation is on-screen only. Do not imply a message was sent.

---

## 5. Tech stack (locked)

| Layer | Choice | Why |
|-------|--------|-----|
| App | **Vite + React + JavaScript** | Explicit: no Next.js, no TypeScript |
| Routing | **React Router** (`BrowserRouter`) | Real URLs for each page |
| Styling | **Tailwind CSS** + a small CSS file for parallax / hover | Fast, mobile-first |
| Fonts | **Fraunces** (display) + **DM Sans** (UI) via @fontsource or Google Fonts | Appetite, not SaaS |
| Data | JS modules / JSON in `src/data/` | Menu, hours, restaurant facts |
| Booking | `src/lib/reservations.js` + **localStorage** | Slots fill in-session and survive refresh |
| Images | Local WebP (+ JPEG fallback) in `public/images/`, tiny `Image` component | Fast LCP without `next/image` |
| Hosting | **Vercel** or **Netlify** as a SPA | Live URL; rewrite all routes to `index.html` |

**Image rules:**

- Hero: `fetchpriority="high"`, no lazy load, `srcset` for ~800w and ~1600w
- All other images: `loading="lazy"` + explicit `width` / `height`
- One `Image` component — do not copy-paste `srcset` on every page
- Unsplash sources credited in README

---

## 6. Information architecture

| Path | Screen |
|------|--------|
| `/` | Homepage |
| `/menu` | Full menu |
| `/reserve` | Reservation flow (one page, stepped) |
| `/reserve/confirmed` | Confirmation |
| `/gallery` | Food + ambiance |
| `/about` | Story + chef |
| `/contact` | Map, hours, phone, socials, demo message form |

No other public routes.

### 6.1 Shared chrome

- Sticky header: wordmark, nav, **Reserve** button (always visible)
- Mobile: compact bar + persistent Reserve CTA; hamburger for the rest of the nav
- Footer: hours, address, phone, Instagram, Facebook, one line: “Bella Vista is a fictional restaurant built as a portfolio demo.”

---

## 7. Screens (locked)

### 7.1 Home `/`

- Full-bleed hero (still image; short muted loop video is optional if it does not hurt LCP)
- Headline + one-line tagline
- Primary CTA: **Reserve a table**. Secondary: **View menu**
- Hours + location strip (today’s hours highlighted)
- Three “tonight” dishes (photo, name, price) → `/menu`
- Short story teaser → `/about`
- 4–6 gallery thumbnails → `/gallery`
- Closing reserve band

Hero text must read on a 390px phone. Use a dark gradient overlay — do not hope the photo is dark enough.

### 7.2 Menu `/menu`

Categories, in this order: **Starters · Pasta · Mains · Desserts · Drinks**

Drinks split on-page into Wine / Cocktails / Non-alcoholic.

Each item: name, one-line description, price, dietary tags (vegan / vegetarian / gluten-free) as **icon + text** (not color alone). Optional badges: chef’s pick, spicy.

Counts (do not ship under these):

- Starters: 8
- Pasta: 6
- Mains: 6
- Desserts: 5
- Drinks: at least 10

Interactions:

- Desktop hover: row/image lifts, name/price emphasize
- Mobile: tap row expands description if truncated
- Sticky category chips with scroll-spy

**Price bands (USD):**

- Starters $14–22
- Pasta $22–32
- Mains $28–44
- Desserts $12–16
- Cocktails $16–18, wine by the glass $14–22

### 7.3 Reserve `/reserve`

One page, stepped. Not a four-route wizard.

1. Party size (1–8). 9+ shows “Call (718) 555-1840” and blocks submit.
2. Date — calendar; block past dates and Mondays.
3. Time slots for that date (see slot rules).
4. Name, phone, email, optional notes.
5. Review → **Confirm**.

**Slot rules:**

- Dinner: 17:30–21:30 every 30 minutes, Tuesday–Sunday
- Lunch: 12:00–14:30 every 30 minutes, Saturday–Sunday only
- Capacity 40 covers per slot; booking subtracts party size
- A party of 6 cannot take a slot with 4 remaining
- Seed some slots as limited or unavailable so the grid is never all-open
- After confirm, remaining capacity updates and persists in `localStorage`
- Reservation ID format: `BV-XXXX` (4+ digits)

**Validation:** required name / phone / email, US phone format `(XXX) XXX-XXXX` as the user types, party 1–8, no submit on a full slot.

### 7.4 Confirmation `/reserve/confirmed`

- Reservation ID
- Date, time, party, name
- Address + hours
- **Add to calendar** (`.ics` download)
- If the guest hits this URL with no booking, redirect to `/reserve`

Do not say “we emailed you.”

### 7.5 Gallery `/gallery`

- 12–16 images, mixed food and room
- Filters: All / Food / Room
- Lightbox on click
- One scroll effect only (subtle parallax or slow scale) — not three competing motions

### 7.6 About `/about`

- Why the second location (3–4 short paragraphs)
- Chef Chiara Bellini: photo, 120–180 word bio, one quote
- Three values: produce, wood-fired, neighborhood — written specifically, not “we care about quality”

### 7.7 Contact `/contact`

- Google Maps embed for 184 N 8th Street, Brooklyn
- Hours table, `tel:` phone, email, Instagram
- Demo form: name, email, message → success toast (no backend). Visible note: “Demo form — messages are not delivered.”

---

## 8. Design (locked)

| Token | Direction |
|-------|-----------|
| Background | Warm cream `#F6EFE6` |
| Surface | Slightly darker cream / paper |
| Text | Charcoal `#1C1410` |
| Accent | Terracotta / wine `#8C2F2A` |
| Secondary accent | Olive `#4A5C3A` |
| Display type | Fraunces |
| UI type | DM Sans |
| Imagery | Dark, close-up food, candle-adjacent room. No white-background stock plates |
| Motion | 150–250ms hovers; smooth scroll; one parallax (hero or gallery only) |
| Breakpoints | 390 / 768 / 1280 |

**Accessibility floor:** contrast on overlays, visible focus on Reserve, 44px tap targets, dietary icons include text.

---

## 9. Technical differentiators (must ship)

- WebP + `srcset` + lazy load (hero eager)
- Slots that react to party size and persist after refresh
- JSON-LD `Restaurant` (+ menu where practical) on Home and Menu
- Open Graph image for link previews
- Per-route document title
- Aim for strong mobile Lighthouse performance on Home (hero is the risk)

---

## 10. Folder shape

```text
bella-vista/
  BIBLE.md
  PLAN.md
  README.md
  index.html
  package.json
  vite.config.js
  public/
    images/          webp + jpeg, OG image
    favicon.svg
  src/
    main.jsx
    App.jsx
    components/
      Header.jsx
      Footer.jsx
      Image.jsx
      DietaryIcons.jsx
    pages/
      Home.jsx
      Menu.jsx
      Reserve.jsx
      Confirmation.jsx
      Gallery.jsx
      About.jsx
      Contact.jsx
    data/
      restaurant.js
      menu.js
      hours.js
    lib/
      reservations.js
    styles/
      index.css
      motion.css
```

---

## 11. Content rules

- Menu names and descriptions must sound orderable. Reject anything that reads as placeholder.
- Photos: search Unsplash for specific dishes (cacio e pepe, tiramisu, negroni, wood-fired pizza, pasta al forno), not “restaurant.”
- Credit Unsplash photographers in README.
- Footer always discloses this is a fictional demo restaurant.

---

## 12. Definition of done

- Live URL, all 7 routes, no dead buttons
- Phone: Home → Reserve → confirmation in under 60 seconds
- At least one slot shows full, one shows limited
- Menu meets item counts, prices, and dietary tags
- README: stack, demo note, Unsplash credits, how to run
- 30–40s screen recording of the booking flow (for Upwork, not in the repo)

---

## 13. What this is not

This is not the clinic project. No multi-step wizard across routes, no provider picker, no staff appointment table. If those are needed, they belong in Brightside Dental, not here.
