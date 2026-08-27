import { Link } from 'react-router-dom'
import { restaurant } from '../data/restaurant.js'
import { hours, hoursSummary } from '../data/hours.js'
import Mark from './Mark.jsx'

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="shell grid gap-14 py-20 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-3">
            <Mark className="h-10 w-8 text-cream" />
            <span className="font-display text-4xl italic font-light">Bella Vista</span>
          </p>
          <p className="meta mt-2 text-cream/70">
            Since {restaurant.since} · {restaurant.address.neighborhood}
          </p>
          <p className="mt-4 max-w-xs leading-relaxed text-cream/70">{restaurant.tagline}</p>
          <Link to="/reserve" className="btn-line mt-8 text-cream">
            Reserve a table
          </Link>
        </div>
        <div>
          <h2 className="eyebrow text-cream/70">Visit</h2>
          <div className="rule mt-4 w-10" />
          <p className="mt-5 leading-relaxed text-cream/80">
            {restaurant.address.street}
            <br />
            {restaurant.address.neighborhood}, {restaurant.address.city} {restaurant.address.zip}
          </p>
          <p className="mt-4">
            <a className="tracking-wide hover:text-cream" href={restaurant.phoneHref}>
              {restaurant.phone}
            </a>
          </p>
          <p className="meta mt-5 flex gap-6 text-cream/70">
            <a href={restaurant.instagram} className="hover:text-cream">
              Instagram
            </a>
            <a href={restaurant.facebook} className="hover:text-cream">
              Facebook
            </a>
          </p>
        </div>
        <div>
          <h2 className="eyebrow text-cream/70">Hours</h2>
          <div className="rule mt-4 w-10" />
          <ul className="mt-5 space-y-2 text-cream/80">
            {hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.label}</span>
                <span className="text-right text-cream/70">{hoursSummary(h)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="meta border-t border-cream/15 px-5 py-6 text-center text-cream/60">
        Bella Vista is a fictional restaurant built as a portfolio demo.
      </p>
    </footer>
  )
}
