import { Link } from 'react-router-dom'
import { restaurant } from '../data/restaurant.js'
import { hours, hoursSummary } from '../data/hours.js'

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl italic">Bella Vista</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/70">
            {restaurant.tagline}
          </p>
          <Link
            to="/reserve"
            className="mt-6 inline-flex min-h-11 items-center border border-brass px-4 text-[0.72rem] tracking-[0.18em] uppercase text-brass hover:bg-brass hover:text-ink"
          >
            Reserve a table
          </Link>
        </div>
        <div>
          <p className="eyebrow text-brass">Visit</p>
          <p className="mt-3 text-sm leading-relaxed">
            {restaurant.address.street}
            <br />
            {restaurant.address.neighborhood}, {restaurant.address.city} {restaurant.address.zip}
          </p>
          <p className="mt-3">
            <a className="text-sm underline-offset-4 hover:underline" href={restaurant.phoneHref}>
              {restaurant.phone}
            </a>
          </p>
          <p className="mt-2 flex gap-4 text-sm">
            <a href={restaurant.instagram} className="hover:text-brass">
              Instagram
            </a>
            <a href={restaurant.facebook} className="hover:text-brass">
              Facebook
            </a>
          </p>
        </div>
        <div>
          <p className="eyebrow text-brass">Hours</p>
          <ul className="mt-3 space-y-1.5 text-sm text-cream/80">
            {hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.label}</span>
                <span className="text-right text-cream/60">{hoursSummary(h)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-cream/10 px-4 py-5 text-center text-xs text-cream/45">
        Bella Vista is a fictional restaurant built as a portfolio demo.
      </p>
    </footer>
  )
}
