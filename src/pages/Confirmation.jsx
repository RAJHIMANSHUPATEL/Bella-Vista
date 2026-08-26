import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { restaurant } from '../data/restaurant.js'
import { toPrettyTime } from '../data/hours.js'
import { downloadIcs, getLastBooking, prettyDate } from '../lib/reservations.js'
import { usePageTitle } from '../components/Seo.jsx'

export default function Confirmation() {
  usePageTitle('You’re booked — Bella Vista')
  const navigate = useNavigate()
  const booking = getLastBooking()

  useEffect(() => {
    if (!booking) navigate('/reserve', { replace: true })
  }, [booking, navigate])

  if (!booking) return null

  return (
    <div className="bg-cream px-4 pt-28 pb-24">
      <div className="mx-auto max-w-lg text-center">
        <p className="eyebrow text-olive">Confirmed</p>
        <h1 className="mt-3 font-display text-5xl italic">You’re on the list.</h1>
        <p className="mt-6 font-display text-3xl text-wine">{booking.id}</p>
        <p className="mt-6 text-lg leading-relaxed">
          {prettyDate(booking.date)} at {toPrettyTime(booking.time)}
          <br />
          Table for {booking.party}, under {booking.name}
        </p>
        <p className="mt-6 text-sm text-ink-soft">
          {restaurant.address.line}
          <br />
          {restaurant.phone}
        </p>
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => downloadIcs(booking)}
            className="inline-flex min-h-12 items-center bg-wine px-6 text-[0.75rem] tracking-[0.16em] text-cream uppercase"
          >
            Add to calendar
          </button>
          <Link
            to="/menu"
            className="inline-flex min-h-12 items-center border border-ink/20 px-6 text-[0.75rem] tracking-[0.16em] uppercase"
          >
            Peek at the menu
          </Link>
        </div>
        <p className="mt-10 text-xs text-ink/50">Demo restaurant — this reservation is stored only in this browser.</p>
      </div>
    </div>
  )
}
