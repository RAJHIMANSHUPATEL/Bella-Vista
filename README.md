# Bella Vista

A fictional modern Italian bistro in Williamsburg. Frontend-only restaurant site with a reservation flow that feels real.

**Demo note:** Bella Vista is not a real restaurant. Bookings are stored in this browser only (`localStorage`). The contact form does not send mail.

## Stack

Vite · React · JavaScript · Tailwind CSS · React Router

No Next.js. No backend.

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

```bash
npm run build
npm run preview
```

## Pages

| Path | Screen |
|------|--------|
| `/` | Home |
| `/menu` | Menu |
| `/reserve` | Book a table |
| `/reserve/confirmed` | Confirmation + calendar file |
| `/gallery` | Food and room photography |
| `/about` | Story and chef |
| `/contact` | Map, hours, demo form |

## Deploy

Static SPA. On Vercel, `vercel.json` already rewrites all routes to `index.html`. On Netlify, `public/_redirects` does the same.

Photos load from Unsplash (`srcset` at 800w / 1600w). Optional local copies:

```bash
node scripts/download-images.mjs
```

## Unsplash credits

Photography is from Unsplash, cropped for this demo:

- Jay Wennington, Chad Montano, David Todd McCarty, Wesual Click, Elevate
- Pablo Merchán Montes, Louis Hansel, Anna Pelzer, Kelsey Knight, Alan Hardman
- Emiliano Vittoriosi, Dan Gold, Brooke Lark, Clem Onojeghuo, Davey Gravy, Adam Jaime

See `src/data/photos.js` for per-image links.
