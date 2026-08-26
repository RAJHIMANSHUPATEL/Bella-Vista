import { Link } from 'react-router-dom'
import { restaurant } from '../data/restaurant.js'
import { usePageTitle } from '../components/Seo.jsx'

export default function NotFound() {
  usePageTitle('Page not found — Bella Vista')

  return (
    <div className="bg-cream px-5 pt-32 pb-28 sm:px-8">
      <div className="mx-auto max-w-xl text-center">
        <p className="eyebrow text-olive">404</p>
        <h1 className="mt-4 font-display text-5xl leading-[1.05] font-light italic sm:text-6xl">
          That page left the table.
        </h1>
        <p className="mt-6 leading-relaxed text-ink-soft">
          The link may be old, or we may have moved it. The card, the room, and the book are all
          still here.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/reserve" className="btn-solid">
            Reserve a table
          </Link>
          <Link to="/menu" className="btn-line text-ink">
            The carte
          </Link>
          <Link to="/" className="btn-line text-ink">
            Home
          </Link>
        </div>
        <p className="mt-10 text-ink-muted">
          Or call the house at{' '}
          <a className="underline-offset-4 hover:underline" href={restaurant.phoneHref}>
            {restaurant.phone}
          </a>
          .
        </p>
      </div>
    </div>
  )
}
