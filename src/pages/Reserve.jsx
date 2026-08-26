import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { restaurant } from '../data/restaurant.js'
import { hours, hoursSummary, toPrettyTime } from '../data/hours.js'
import { usePageTitle } from '../components/Seo.jsx'
import {
  canBookDate,
  createBooking,
  formatPhone,
  isValidPhone,
  nextOpenDate,
  prettyDate,
  serviceWindowsForDate,
  slotStatus,
} from '../lib/reservations.js'

const STEPS = ['Party', 'Date', 'Time', 'Details', 'Review']

function Field({ id, label, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id} className="mb-1.5 block text-xs tracking-[0.14em] uppercase">
        {label} <span className="text-wine">*</span>
      </label>
      {children}
      <p className="error-msg" id={`${id}-error`}>
        <span aria-hidden="true">·</span> {error}
      </p>
    </div>
  )
}

export default function Reserve() {
  usePageTitle('Reserve — Bella Vista')
  const navigate = useNavigate()
  const [party, setParty] = useState(2)
  const [date, setDate] = useState(nextOpenDate())
  const [time, setTime] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [tick, setTick] = useState(0)

  const tooLarge = party > restaurant.partyMaxOnline
  const dateOk = canBookDate(date)
  const windows = useMemo(() => (dateOk ? serviceWindowsForDate(date) : []), [date, dateOk, tick])

  const minDate = nextOpenDate()
  const max = new Date()
  max.setDate(max.getDate() + 60)
  const maxDate = max.toISOString().slice(0, 10)

  function chooseTime(t) {
    setTime(t)
  }

  function onSubmit(e) {
    e.preventDefault()
    setSubmitError('')
    if (tooLarge) return
    if (!dateOk || !time) {
      setSubmitError('Choose a date and an open time.')
      return
    }
    if (!name.trim() || !isValidPhone(phone) || !email.trim()) {
      setSubmitError('Name, a 10-digit phone, and email are required.')
      return
    }
    try {
      createBooking({
        party: Number(party),
        date,
        time,
        name: name.trim(),
        phone,
        email: email.trim(),
        notes: notes.trim(),
      })
      navigate('/reserve/confirmed')
    } catch (err) {
      setSubmitError(err.message)
      setTick((n) => n + 1)
    }
  }

  return (
    <div className="bg-paper pt-24 pb-24">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        <p className="eyebrow text-wine">The book</p>
        <h1 className="mt-3 font-display text-5xl italic">Reserve a table</h1>
        <p className="mt-3 text-sm text-ink-soft">
          Parties of 9 or more, call{' '}
          <a className="underline" href={restaurant.phoneHref}>
            {restaurant.phone}
          </a>
          .
        </p>

        <ol className="mt-8 flex gap-2 text-[0.65rem] tracking-[0.16em] uppercase text-ink/40">
          {STEPS.map((s, i) => (
            <li key={s} className={i === 0 ? 'text-wine' : ''}>
              {s}
              {i < STEPS.length - 1 ? <span className="mx-2">/</span> : null}
            </li>
          ))}
        </ol>

        <form onSubmit={onSubmit} className="mt-8 space-y-8 bg-cream p-6 shadow-[0_20px_50px_rgba(28,20,16,0.08)] sm:p-8">
          <fieldset>
            <legend className="font-display text-2xl italic">Party size</legend>
            <div className="mt-4 flex flex-wrap gap-2">
              {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    setParty(n)
                    setTime('')
                  }}
                  className={`slot-btn min-h-11 min-w-11 ${
                    party === n ? 'bg-wine text-cream' : 'border border-ink/15 hover:border-wine'
                  }`}
                >
                  {n === 9 ? '9+' : n}
                </button>
              ))}
            </div>
            {tooLarge ? (
              <p className="mt-4 text-sm text-wine">
                For 9 or more, call{' '}
                <a className="underline" href={restaurant.phoneHref}>
                  {restaurant.phone}
                </a>
                . Online booking stops at 8.
              </p>
            ) : null}
          </fieldset>

          <fieldset disabled={tooLarge} className="disabled:opacity-50">
            <legend className="font-display text-2xl italic">Date</legend>
            <input
              type="date"
              required
              min={minDate}
              max={maxDate}
              value={date}
              onChange={(e) => {
                setDate(e.target.value)
                setTime('')
              }}
              className="mt-4 min-h-12 w-full border border-ink/15 bg-cream px-3"
            />
            {!dateOk ? (
              <p className="mt-2 text-sm text-wine">We are closed Mondays, and past dates are not bookable.</p>
            ) : (
              <p className="mt-2 text-sm text-ink-soft">{hoursSummary(hours[new Date(`${date}T12:00`).getDay()])}</p>
            )}
          </fieldset>

          <fieldset disabled={tooLarge || !dateOk}>
            <legend className="font-display text-2xl italic">Time</legend>
            {windows.map((win) => (
              <div key={win.service} className="mt-4">
                <p className="eyebrow text-olive">{win.service}</p>
                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {win.times.map((t) => {
                    const status = slotStatus(date, t, tooLarge ? 2 : Number(party))
                    const selected = time === t
                    return (
                      <button
                        key={t}
                        type="button"
                        disabled={!status.available}
                        onClick={() => chooseTime(t)}
                        className={`slot-btn min-h-12 px-2 text-sm ${
                          selected
                            ? 'bg-wine text-cream'
                            : status.state === 'full' || status.state === 'too-small'
                              ? 'cursor-not-allowed border border-ink/10 text-ink/30 line-through'
                              : status.state === 'limited'
                                ? 'border border-brass text-ink hover:bg-brass/20'
                                : 'border border-ink/15 hover:border-wine'
                        }`}
                      >
                        <span className="block">{toPrettyTime(t)}</span>
                        <span className="block text-[0.62rem] tracking-wide uppercase">
                          {status.state === 'full'
                            ? 'Full'
                            : status.state === 'too-small'
                              ? `Seats ${status.remaining}`
                              : status.state === 'limited'
                                ? 'Limited'
                                : 'Open'}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </fieldset>

          <fieldset disabled={tooLarge} className="space-y-4">
            <legend className="font-display text-2xl italic">Your details</legend>
            <Field id="guest-name" label="Name" error="Name is required.">
              <input
                id="guest-name"
                name="name"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="min-h-12 w-full border border-ink/15 bg-cream px-3"
                aria-errormessage="guest-name-error"
              />
            </Field>
            <Field id="guest-phone" label="Phone" error="Enter a 10-digit US number.">
              <input
                id="guest-phone"
                name="tel"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                required
                pattern="\(\d{3}\) \d{3}-\d{4}"
                value={phone}
                onChange={(e) => setPhone(formatPhone(e.target.value))}
                placeholder="(718) 555-1840"
                className="min-h-12 w-full border border-ink/15 bg-cream px-3"
                aria-errormessage="guest-phone-error"
              />
            </Field>
            <Field id="guest-email" label="Email" error="A valid email is required.">
              <input
                id="guest-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-h-12 w-full border border-ink/15 bg-cream px-3"
                aria-errormessage="guest-email-error"
              />
            </Field>
            <div>
              <label htmlFor="guest-notes" className="mb-1.5 block text-xs tracking-[0.14em] uppercase">
                Notes
              </label>
              <textarea
                id="guest-notes"
                name="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full border border-ink/15 bg-cream px-3 py-2"
              />
            </div>
          </fieldset>

          {time && !tooLarge ? (
            <div className="border-t border-ink/10 pt-6">
              <p className="eyebrow text-olive">Review</p>
              <p className="mt-3 font-display text-2xl italic">
                {prettyDate(date)} · {toPrettyTime(time)} · {party} {party === 1 ? 'guest' : 'guests'}
              </p>
            </div>
          ) : null}

          {submitError ? <p className="text-sm text-wine">{submitError}</p> : null}

          <button
            type="submit"
            disabled={tooLarge}
            className="inline-flex min-h-12 w-full items-center justify-center bg-wine text-[0.78rem] font-semibold tracking-[0.16em] text-cream uppercase hover:bg-wine-deep disabled:opacity-40"
          >
            Confirm reservation
          </button>
        </form>
      </div>
    </div>
  )
}
