import { useState } from 'react'
import { restaurant } from '../data/restaurant.js'
import { hours, hoursSummary } from '../data/hours.js'
import { usePageTitle } from '../components/Seo.jsx'

export default function Contact() {
  usePageTitle('Contact — Bella Vista')
  const [sent, setSent] = useState(false)

  function onSubmit(e) {
    e.preventDefault()
    setSent(true)
    e.currentTarget.reset()
  }

  return (
    <div className="bg-cream pt-24 pb-24">
      <header className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="eyebrow text-wine">Find us</p>
        <h1 className="mt-3 font-display text-5xl italic">Contact</h1>
      </header>

      <div className="mx-auto mt-12 grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-lg">
            {restaurant.address.street}
            <br />
            {restaurant.address.neighborhood}, {restaurant.address.city} {restaurant.address.state}{' '}
            {restaurant.address.zip}
          </p>
          <p className="mt-4">
            <a className="text-wine underline-offset-4 hover:underline" href={restaurant.phoneHref}>
              {restaurant.phone}
            </a>
            <br />
            <a className="underline-offset-4 hover:underline" href={`mailto:${restaurant.email}`}>
              {restaurant.email}
            </a>
          </p>
          <p className="mt-4 flex gap-4 text-sm">
            <a href={restaurant.instagram} className="hover:text-wine">
              {restaurant.instagramHandle}
            </a>
            <a href={restaurant.facebook} className="hover:text-wine">
              Facebook
            </a>
          </p>

          <h2 className="mt-10 font-display text-2xl italic">Hours</h2>
          <ul className="mt-3 space-y-1.5 text-sm">
            {hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-6 border-b border-ink/10 py-2">
                <span>{h.label}</span>
                <span className="text-ink-soft">{hoursSummary(h)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <h2 className="font-display text-2xl italic">Write to us</h2>
            <p className="mt-2 text-xs text-ink/50">Demo form — messages are not delivered.</p>
            {sent ? (
              <p className="mt-4 text-olive" role="status">
                Thank you. In a real restaurant this would reach the host stand. Here, it stops on this page.
              </p>
            ) : (
              <form onSubmit={onSubmit} className="mt-4 space-y-4">
                <div className="field">
                  <label htmlFor="c-name" className="mb-1.5 block text-xs tracking-[0.14em] uppercase">
                    Name <span className="text-wine">*</span>
                  </label>
                  <input
                    id="c-name"
                    name="name"
                    autoComplete="name"
                    required
                    className="min-h-12 w-full border border-ink/15 bg-cream px-3"
                    aria-errormessage="c-name-error"
                  />
                  <p className="error-msg" id="c-name-error">
                    <span aria-hidden="true">·</span> Name is required.
                  </p>
                </div>
                <div className="field">
                  <label htmlFor="c-email" className="mb-1.5 block text-xs tracking-[0.14em] uppercase">
                    Email <span className="text-wine">*</span>
                  </label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="min-h-12 w-full border border-ink/15 bg-cream px-3"
                    aria-errormessage="c-email-error"
                  />
                  <p className="error-msg" id="c-email-error">
                    <span aria-hidden="true">·</span> A valid email is required.
                  </p>
                </div>
                <div className="field">
                  <label htmlFor="c-msg" className="mb-1.5 block text-xs tracking-[0.14em] uppercase">
                    Message <span className="text-wine">*</span>
                  </label>
                  <textarea
                    id="c-msg"
                    name="message"
                    required
                    rows={5}
                    className="w-full border border-ink/15 bg-cream px-3 py-2"
                    aria-errormessage="c-msg-error"
                  />
                  <p className="error-msg" id="c-msg-error">
                    <span aria-hidden="true">·</span> Please write a message.
                  </p>
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-12 items-center bg-wine px-6 text-[0.75rem] tracking-[0.16em] text-cream uppercase"
                >
                  Send
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="min-h-[360px] overflow-hidden bg-paper">
          <iframe
            title="Map of Bella Vista on North 8th Street"
            src={restaurant.mapsEmbed}
            className="h-full min-h-[420px] w-full border-0 grayscale"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <p className="p-3 text-xs">
            <a href={restaurant.mapsLink} className="underline-offset-4 hover:underline">
              Open in Google Maps
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
