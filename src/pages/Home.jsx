import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Picture from '../components/Image.jsx'
import JsonLd, { usePageTitle } from '../components/Seo.jsx'
import { restaurant } from '../data/restaurant.js'
import { tonight, formatPrice } from '../data/menu.js'
import { closedDaysLabel, lastSeating, todayStripLabel } from '../data/hours.js'

const HOUSE = [
  { n: 'I', title: 'Oak, not a switch', body: 'The oven runs on wood you can hear from the bar.' },
  { n: 'II', title: 'Rolled before noon', body: 'Pasta is made in the morning. If the dough is tired, it is not on the card.' },
  { n: 'III', title: 'Mondays we rest', body: 'The room is closed. Come Tuesday hungry.' },
]

export default function Home() {
  usePageTitle('Bella Vista — Williamsburg')
  const heroRef = useRef(null)

  useEffect(() => {
    const wrap = heroRef.current
    if (!wrap) return
    if (CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const bg = wrap.querySelector('.layer-image')
    const fg = wrap.querySelector('.layer-copy')
    if (!bg) return

    const onScroll = () => {
      const rect = wrap.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, -rect.top / (rect.height || 1)))
      bg.style.transform = `translateY(${p * 12}%)`
      if (fg) fg.style.transform = `translateY(${p * -6}%)`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const [featured] = tonight

  return (
    <>
      <JsonLd />
      <section ref={heroRef} className="hero-parallax relative text-cream">
        <div className="layer-image">
          <Picture
            name="table"
            eager
            width={1600}
            height={1066}
            className="block h-full w-full"
            imgClassName="h-full w-full object-cover"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 z-[1] bg-[linear-gradient(to_bottom,rgba(22,23,20,0.62)_0%,rgba(22,23,20,0.2)_40%,rgba(22,23,20,0.5)_86%,var(--color-olive)_100%)]" />
        <div className="layer-copy relative z-[2] flex min-h-dvh flex-col justify-end px-5 pb-16 pt-28 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-20 lg:pb-20">
          <div>
            <p className="eyebrow text-cream/80">
              {restaurant.address.neighborhood} · since {restaurant.since}
            </p>
            <p className="mt-5 font-display text-xl font-light italic text-cream/80 sm:text-2xl">Come to</p>
            <h1 className="display-hero mt-1">the table.</h1>
            <p className="mt-6 max-w-md font-display text-2xl font-light italic text-cream/90 sm:text-3xl">
              {restaurant.line}
            </p>
          </div>
          <div className="mt-10 max-w-xs lg:mb-3 lg:mt-0">
            <p className="font-display text-xl font-light italic text-cream/80">Il forno è acceso.</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link to="/reserve" className="btn-line text-cream">
                Reserve a table
              </Link>
              <Link
                to="/menu"
                className="inline-flex min-h-[2.85rem] items-center text-[0.66rem] tracking-[0.26em] uppercase text-cream hover:text-cream/80"
              >
                The carte
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Today at a glance" className="bg-olive text-cream">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-[0.72rem] tracking-[0.2em] uppercase">{todayStripLabel()}</p>
          <p className="text-[0.72rem] tracking-[0.2em] uppercase text-cream/80">
            Last seating {lastSeating()} · {closedDaysLabel()}
          </p>
          <p className="text-[0.72rem] tracking-[0.2em] uppercase text-cream/80">
            {restaurant.address.street} · {restaurant.address.neighborhood}
          </p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="eyebrow text-olive">From the oven to last light</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-light sm:text-5xl">
            A house that still rolls pasta in the morning, and keeps the fire close enough to hear.
          </h2>
          <ul className="mt-14 grid gap-8 md:grid-cols-3 md:gap-10">
            {HOUSE.map((rule) => (
              <li key={rule.n} className="border-t border-olive/30 bg-cream px-6 py-8">
                <p className="font-display text-3xl font-light italic text-olive">{rule.n}</p>
                <h3 className="mt-3 font-display text-2xl font-light italic sm:text-3xl">{rule.title}</h3>
                <p className="mt-3 max-w-xs leading-relaxed text-ink-soft">{rule.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-olive">Printed tonight</p>
              <h2 className="mt-3 font-display text-4xl font-light italic sm:text-5xl">From the fire</h2>
            </div>
            <Link to="/menu" className="hidden text-[0.66rem] tracking-[0.24em] uppercase text-ink-soft hover:text-ink sm:inline">
              Full carte
            </Link>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <Link to="/menu" className="dish-card group relative block overflow-hidden lg:col-span-6">
              <Picture
                name={featured.photo}
                width={1200}
                height={900}
                className="block aspect-4/3 w-full"
                imgClassName="h-full w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(22,21,19,0.78)_0%,rgba(22,21,19,0.12)_48%,transparent_62%)]">
                <span className="absolute inset-x-0 bottom-0 px-6 pb-5 text-cream sm:px-7 sm:pb-6">
                  <span className="eyebrow text-cream/80">Chef’s pick</span>
                  <span className="mt-2 block font-display text-3xl font-light italic sm:text-4xl">{featured.name}</span>
                  <span className="mt-3 block text-xs tracking-[0.22em] uppercase text-cream/80">
                    {formatPrice(featured.price)}
                  </span>
                </span>
              </span>
            </Link>

            <div className="lg:col-span-6 lg:pt-1">
              <ul>
                {tonight.map((dish) => (
                  <li key={dish.name} className="border-b border-ink/10 py-3.5 first:pt-0">
                    <Link to="/menu" className="flex items-baseline gap-3">
                      <span className="font-display text-2xl font-light italic">{dish.name}</span>
                      <span className="menu-dots" aria-hidden="true" />
                      <span className="shrink-0 text-sm tracking-widest text-ink-soft">{formatPrice(dish.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to="/menu"
                className="mt-6 inline-block text-[0.66rem] tracking-[0.24em] uppercase text-ink-soft hover:text-ink sm:hidden"
              >
                Full carte
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink px-5 py-24 text-cream sm:px-8 sm:py-32">
        <blockquote className="display-quote mx-auto max-w-5xl text-center">
          {restaurant.chef.quote}
        </blockquote>
        <p className="mt-10 text-center text-[0.68rem] tracking-[0.22em] text-cream/70 uppercase">
          {restaurant.chef.name} · {restaurant.chef.title}
        </p>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-stretch lg:grid-cols-2">
            <div className="story-parallax min-h-[70vh] overflow-hidden">
              <div className="layer-image h-[120%] min-h-[70vh]">
                <Picture
                  name="interior"
                  width={1400}
                  height={1800}
                  className="block h-full min-h-[70vh] w-full"
                  imgClassName="h-full w-full object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center px-6 py-20 sm:px-14">
              <p className="eyebrow text-olive">A neighborhood table</p>
              <p className="mt-5 font-display text-5xl leading-none font-light italic text-olive sm:text-6xl">
                {restaurant.since}
                <span className="mx-3 text-3xl text-ink-soft">→</span>
                2025
              </p>
              <h2 className="mt-8 font-display text-4xl leading-[1.05] font-light italic sm:text-5xl">
                In the neighborhood, with the neighborhood at the table.
              </h2>
              <p className="mt-6 max-w-md leading-[1.85] text-ink-soft">
                Carroll Gardens taught us how to cook for people we knew by name. Williamsburg asked
                for taller windows, a quieter bar, and the same fire — pasta rolled before noon, a
                list of amari that does not apologize.
              </p>
              <Link to="/about" className="btn-line mt-10 self-start text-ink">
                Read the story
              </Link>
            </div>
          </div>
          <div className="grid lg:grid-cols-2">
            <Link
              to="/menu?c=drinks"
              className="dish-card group relative min-h-[52vh] overflow-hidden lg:min-h-[70vh]"
            >
              <Picture
                name="bar"
                width={1200}
                height={1600}
                className="block h-full min-h-[52vh] w-full lg:min-h-[70vh]"
                imgClassName="h-full w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(22,21,19,0.76)_0%,transparent_52%)]">
                <span className="absolute inset-x-0 bottom-0 px-8 pb-10 text-cream">
                  <span className="eyebrow text-cream/80">Stay for one more</span>
                  <span className="mt-3 block font-display text-4xl font-light italic sm:text-5xl">The bar</span>
                  <span className="mt-3 block text-[0.66rem] tracking-[0.24em] uppercase text-cream/80">
                    See the drinks list
                  </span>
                </span>
              </span>
            </Link>
            <Link
              to="/gallery"
              className="dish-card group relative min-h-[52vh] overflow-hidden lg:min-h-[70vh]"
            >
              <Picture
                name="negroni"
                width={1200}
                height={1600}
                className="block h-full min-h-[52vh] w-full lg:min-h-[70vh]"
                imgClassName="h-full w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(22,21,19,0.76)_0%,transparent_52%)]">
                <span className="absolute inset-x-0 bottom-0 px-8 pb-10 text-cream">
                  <span className="eyebrow text-cream/80">The house pour</span>
                  <span className="mt-3 block font-display text-4xl font-light italic sm:text-5xl">Negroni</span>
                  <span className="mt-3 block text-[0.66rem] tracking-[0.24em] uppercase text-cream/80">
                    Into the gallery
                  </span>
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-olive px-5 py-24 text-center text-cream sm:py-28">
        <p className="eyebrow text-cream/80">Come on in</p>
        <h2 className="mx-auto mt-6 max-w-3xl font-display text-5xl leading-[0.95] font-light italic sm:text-7xl">
          Come hungry.
          <br />
          Leave slowly.
        </h2>
        <p className="mx-auto mt-6 max-w-sm leading-relaxed text-cream/80">
          Last seating {lastSeating()}. {closedDaysLabel()}. Parties of{' '}
          {restaurant.partyMaxOnline + 1} or more, call the house.
        </p>
        <Link to="/reserve" className="btn-line mt-12 text-cream">
          Reserve a table
        </Link>
      </section>
    </>
  )
}
