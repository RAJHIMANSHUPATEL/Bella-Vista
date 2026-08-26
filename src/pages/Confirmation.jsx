import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { restaurant } from '../data/restaurant.js'
import { toPrettyTime } from '../data/hours.js'
import { downloadIcs, getBookingById, getLastBooking, prettyDate } from '../lib/reservations.js'
import PageHeader from '../components/PageHeader.jsx'
import { usePageTitle } from '../components/Seo.jsx'

export default function Confirmation() {
  const navigate = useNavigate()
  const { id } = useParams()
  const booking = id ? getBookingById(id) : getLastBooking()
  const missing = Boolean(id) && !booking

  usePageTitle(missing ? 'Reservation not found — Bella Vista' : 'You’re booked — Bella Vista')

  useEffect(() => {
    if (!id && !booking) navigate('/reserve', { replace: true })
  }, [id, booking, navigate])

  // No id and no booking in this session: the effect above is already redirecting.
  if (!booking && !missing) return null

  if (missing) {
    return (
      <div className="page bg-cream px-5 sm:px-8">
        <PageHeader
          kicker={`Reservation ${id}`}
          title="We can’t find that one."
          align="center"
          className="mx-auto max-w-lg"
        />
        <div className="mx-auto max-w-lg text-center">
          <p className="mt-6 leading-relaxed text-ink-soft">
            Reservations on this demo are saved in the browser that made them, so a link opened
            elsewhere won’t resolve. Call the house and we’ll find you in the book.
          </p>
          <p className="mt-6">
            <a className="font-display text-3xl italic underline-offset-4 hover:underline" href={restaurant.phoneHref}>
              {restaurant.phone}
            </a>
          </p>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link to="/reserve" className="btn-solid">
              Book a table
            </Link>
            <Link to="/menu" className="btn-line text-ink">
              Read the menu
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page bg-cream px-5 sm:px-8">
      <PageHeader
        kicker="Confirmed"
        title="You’re on the list."
        align="center"
        className="mx-auto max-w-lg"
      />
      <div className="mx-auto max-w-lg text-center">
        <p className="mt-8 font-display text-4xl font-light italic text-ink-soft">{booking.id}</p>
        <p className="mt-6 text-lg leading-relaxed">
          {prettyDate(booking.date)} at {toPrettyTime(booking.time)}
          <br />
          Table for {booking.party}, under {booking.name}
        </p>
        <p className="mt-6 text-ink-soft">
          {restaurant.address.line}
          <br />
          <a className="underline-offset-4 hover:underline" href={restaurant.phoneHref}>
            {restaurant.phone}
          </a>
        </p>
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button type="button" onClick={() => downloadIcs(booking)} className="btn-solid">
            Add to calendar
          </button>
          <Link to="/menu" className="btn-line text-ink">
            Peek at the menu
          </Link>
        </div>
        <p className="mt-10 text-ink-muted">
          Demo restaurant — this reservation is stored only in this browser.
        </p>
      </div>
    </div>
  )
}
