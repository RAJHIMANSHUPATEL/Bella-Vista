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

function Field({ id, label, error, invalid, children }) {
  return (
    <div className="field">
      <label htmlFor={id} className="mb-1.5 block text-xs tracking-[0.14em] uppercase">
        {label}{' '}
        <span className="text-wine" aria-hidden="true">
          *
        </span>
      </label>
      {children}
      <p className="error-msg" id={`${id}-error`} data-invalid={invalid || undefined}>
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
  const [attempted, setAttempted] = useState(false)
  const [tick, setTick] = useState(0)

  const tooLarge = party > restaurant.partyMaxOnline
  const dateOk = canBookDate(date)
  const windows = useMemo(() => (dateOk ? serviceWindowsForDate(date) : []), [date, dateOk, tick])

  const minDate = nextOpenDate()
  const max = new Date()
  max.setDate(max.getDate() + 60)
  const maxDate = max.toISOString().slice(0, 10)

  const nameOk = Boolean(name.trim())
  const phoneOk = isValidPhone(phone)
  const emailOk = /\S+@\S+\.\S+/.test(email)
  const detailsOk = nameOk && phoneOk && emailOk

  const steps = [
    { label: 'Party', done: !tooLarge },
    { label: 'Date', done: dateOk },
    { label: 'Time', done: Boolean(time) },
    { label: 'Details', done: detailsOk },
    { label: 'Review', done: false },
  ]
  const currentStep = steps.findIndex((s) => !s.done)

  function onSubmit(e) {
    e.preventDefault()
    setSubmitError('')
    setAttempted(true)

    if (tooLarge) {
      setSubmitError(`For parties over ${restaurant.partyMaxOnline}, please call ${restaurant.phone}.`)
      return
    }
    if (!dateOk) {
      setSubmitError('Choose a date we are open.')
      document.getElementById('guest-date')?.focus()
      return
    }
    if (!time) {
      setSubmitError('Choose a service time.')
      document.getElementById('time-heading')?.scrollIntoView({ block: 'center' })
      return
    }
    if (!detailsOk) {
      setSubmitError('We still need your name, a 10-digit phone, and an email.')
      const firstBad = !nameOk ? 'guest-name' : !phoneOk ? 'guest-phone' : 'guest-email'
      document.getElementById(firstBad)?.focus()
      return
    }

    try {
      const booking = createBooking({
        party: Number(party),
        date,
        time,
        name: name.trim(),
        phone,
        email: email.trim(),
        notes: notes.trim(),
      })
      navigate(`/reserve/confirmed/${booking.id}`)
    } catch (err) {
      setSubmitError(err.message)
      setTime('')
      setTick((n) => n + 1)
    }
  }

  return (
    <div className="bg-paper pt-24 pb-24">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        <p className="eyebrow text-olive">The book</p>
        <h1 className="mt-4 font-display text-6xl font-light italic">Reserve a table</h1>
        <p className="mt-3 text-ink-soft">
          Parties of {restaurant.partyMaxOnline + 1} or more, call{' '}
          <a className="underline" href={restaurant.phoneHref}>
            {restaurant.phone}
          </a>
          .
        </p>

        <ol className="mt-8 flex flex-wrap gap-x-2 gap-y-1 text-[0.65rem] tracking-[0.16em] uppercase">
          {steps.map((step, i) => {
            const isCurrent = i === currentStep
            return (
              <li
                key={step.label}
                aria-current={isCurrent ? 'step' : undefined}
                className={step.done ? 'text-olive' : isCurrent ? 'text-ink' : 'text-ink-muted'}
              >
                {step.done ? (
                  <span aria-hidden="true" className="mr-1">
                    ✓
                  </span>
                ) : null}
                {step.label}
                <span className="sr-only">{step.done ? ' — done' : isCurrent ? ' — current step' : ''}</span>
                {i < steps.length - 1 ? (
                  <span className="mx-2 text-ink-muted" aria-hidden="true">
                    /
                  </span>
                ) : null}
              </li>
            )
          })}
        </ol>

        <form
          onSubmit={onSubmit}
          noValidate
          className="mt-10 space-y-10 border border-ink/12 bg-cream/70 p-7 sm:p-10"
        >
          <fieldset>
            <legend className="font-display text-3xl font-light italic">Party size</legend>
            <div className="mt-4 flex flex-wrap gap-2">
              {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={party === n}
                  onClick={() => {
                    setParty(n)
                    setTime('')
                  }}
                  className={`slot-btn min-h-11 min-w-11 ${
                    party === n ? 'border border-ink bg-ink text-cream' : 'border border-ink/15 hover:border-ink'
                  }`}
                >
                  {n === 9 ? '9+' : n}
                  <span className="sr-only"> {n === 9 ? 'nine or more guests' : 'guests'}</span>
                </button>
              ))}
            </div>
            {tooLarge ? (
              <p className="mt-4 text-wine">
                For 9 or more, call{' '}
                <a className="underline" href={restaurant.phoneHref}>
                  {restaurant.phone}
                </a>
                . Online booking stops at {restaurant.partyMaxOnline}.
              </p>
            ) : null}
          </fieldset>

          <div className={tooLarge ? 'opacity-50' : undefined}>
            <label htmlFor="guest-date" className="block font-display text-3xl font-light italic">
              Date
            </label>
            <input
              id="guest-date"
              type="date"
              required
              disabled={tooLarge}
              min={minDate}
              max={maxDate}
              value={date}
              aria-invalid={attempted && !dateOk ? true : undefined}
              onChange={(e) => {
                setDate(e.target.value)
                setTime('')
              }}
              className="mt-4 min-h-12 w-full border border-ink/15 bg-cream px-3"
            />
            {!dateOk ? (
              <p className="mt-2 text-wine">We are closed Mondays, and past dates are not bookable.</p>
            ) : (
              <p className="mt-2 text-ink-soft">{hoursSummary(hours[new Date(`${date}T12:00`).getDay()])}</p>
            )}
          </div>

          <fieldset disabled={tooLarge || !dateOk} className="disabled:opacity-50">
            <legend id="time-heading" className="font-display text-3xl font-light italic">
              Time
            </legend>
            {windows.map((win) => (
              <div key={win.service} className="mt-4">
                <p className="eyebrow text-olive">{win.service}</p>
                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {win.times.map((t) => {
                    const status = slotStatus(date, t, tooLarge ? 2 : Number(party))
                    const selected = time === t
                    const blocked = !status.available
                    const note =
                      status.state === 'full'
                        ? 'Full'
                        : status.state === 'too-small'
                          ? `Seats ${status.remaining}`
                          : status.state === 'limited'
                            ? 'Limited'
                            : 'Open'
                    return (
                      <button
                        key={t}
                        type="button"
                        // aria-disabled rather than disabled: unavailable slots stay
                        // focusable so keyboard and screen reader users can hear why.
                        aria-disabled={blocked || undefined}
                        aria-pressed={selected}
                        onClick={() => {
                          if (blocked) return
                          setTime(t)
                        }}
                        className={`slot-btn min-h-12 px-2 ${
                          selected
                            ? 'border border-ink bg-ink text-cream'
                            : blocked
                              ? 'cursor-not-allowed border border-ink/10 text-ink-muted line-through'
                              : status.state === 'limited'
                                ? 'border border-olive text-ink hover:bg-olive/10'
                                : 'border border-ink/15 hover:border-ink'
                        }`}
                      >
                        <span className="block">{toPrettyTime(t)}</span>
                        <span className="block text-[0.62rem] tracking-wide uppercase">{note}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </fieldset>

          <fieldset disabled={tooLarge} className="space-y-4 disabled:opacity-50">
            <legend className="font-display text-3xl font-light italic">Your details</legend>
            <Field id="guest-name" label="Name" error="Name is required." invalid={attempted && !nameOk}>
              <input
                id="guest-name"
                name="name"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="min-h-12 w-full border border-ink/15 bg-cream px-3"
                aria-invalid={attempted && !nameOk ? true : undefined}
                aria-describedby={attempted && !nameOk ? 'guest-name-error' : undefined}
              />
            </Field>
            <Field
              id="guest-phone"
              label="Phone"
              error="Enter a 10-digit US number."
              invalid={attempted && !phoneOk}
            >
              <input
                id="guest-phone"
                name="tel"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                required
                value={phone}
                onChange={(e) => setPhone(formatPhone(e.target.value))}
                placeholder="(718) 555-1840"
                className="min-h-12 w-full border border-ink/15 bg-cream px-3"
                aria-invalid={attempted && !phoneOk ? true : undefined}
                aria-describedby={attempted && !phoneOk ? 'guest-phone-error' : undefined}
              />
            </Field>
            <Field
              id="guest-email"
              label="Email"
              error="A valid email is required."
              invalid={attempted && !emailOk}
            >
              <input
                id="guest-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-h-12 w-full border border-ink/15 bg-cream px-3"
                aria-invalid={attempted && !emailOk ? true : undefined}
                aria-describedby={attempted && !emailOk ? 'guest-email-error' : undefined}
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
            <p className="text-ink-muted">Fields marked * are required.</p>
          </fieldset>

          {time && !tooLarge ? (
            <div className="border-t border-ink/10 pt-6">
              <p className="eyebrow text-olive">Review</p>
              <p className="mt-3 font-display text-2xl italic">
                {prettyDate(date)} · {toPrettyTime(time)} · {party} {party === 1 ? 'guest' : 'guests'}
              </p>
            </div>
          ) : null}

          <p role="alert" className="text-wine">
            {submitError}
          </p>

          <button type="submit" className="btn-solid w-full">
            Confirm reservation
          </button>
        </form>
      </div>
    </div>
  )
}
