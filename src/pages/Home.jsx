import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Picture from '../components/Image.jsx'
import JsonLd, { usePageTitle } from '../components/Seo.jsx'
import { restaurant } from '../data/restaurant.js'
import { tonight, formatPrice } from '../data/menu.js'
import { todayStripLabel } from '../data/hours.js'

export default function Home() {
  usePageTitle('Bella Vista — Williamsburg')
  const heroRef = useRef(null)

  useEffect(() => {
    const wrap = heroRef.current
    if (!wrap) return
    if (CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const layer = wrap.querySelector('.layer-image')
    if (!layer) return

    const onScroll = () => {
      const rect = wrap.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, -rect.top / (rect.height || 1)))
      layer.style.transform = `scale(${1.12 + progress * 0.08}) translateY(${progress * 8}%)`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <JsonLd />
      <section ref={heroRef} className="hero-parallax relative min-h-[100svh] text-cream">
        <div className="layer-image absolute inset-0">
          <Picture
            name="hero"
            eager
            width={1600}
            height={1066}
            className="block h-full w-full"
            imgClassName="h-full w-full object-cover"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-b from-ink/70 via-ink/35 to-cream" />
        <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-4 pb-16 pt-28 sm:px-8 lg:px-16">
          <p className="eyebrow text-brass">Williamsburg · Est. 2018</p>
          <h1 className="mt-4 max-w-4xl font-display text-[3.4rem] leading-[0.9] font-normal italic sm:text-7xl lg:text-8xl">
            {restaurant.headline}
          </h1>
          <p className="mt-5 max-w-md text-base text-cream/85 sm:text-lg">{restaurant.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/reserve"
              className="inline-flex min-h-12 items-center bg-wine px-6 text-[0.78rem] font-semibold tracking-[0.16em] text-cream uppercase hover:bg-wine-deep"
            >
              Reserve a table
            </Link>
            <Link
              to="/menu"
              className="inline-flex min-h-12 items-center border border-cream/50 px-6 text-[0.78rem] tracking-[0.16em] uppercase hover:bg-cream hover:text-ink"
            >
              View menu
            </Link>
          </div>
        </div>
      </section>

      <div className="bg-wine text-cream">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-medium">{todayStripLabel()}</p>
          <p className="text-cream/75">
            {restaurant.address.street}, {restaurant.address.neighborhood}
            <span className="mx-2 text-brass">·</span>
            <a href={restaurant.phoneHref} className="underline-offset-4 hover:underline">
              {restaurant.phone}
            </a>
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-wine">Tonight</p>
            <h2 className="mt-3 font-display text-4xl italic sm:text-5xl">From the fire</h2>
          </div>
          <Link to="/menu" className="hidden text-sm tracking-wide underline-offset-4 hover:underline sm:inline">
            Full menu
          </Link>
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {tonight.map((dish) => (
            <li key={dish.name}>
              <Link to="/menu" className="dish-card group block">
                <div className="overflow-hidden">
                  <Picture
                    name={dish.photo}
                    width={800}
                    height={1000}
                    className="block aspect-3/4 w-full"
                    imgClassName="h-full w-full object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl italic group-hover:text-wine">{dish.name}</h3>
                  <span className="text-sm text-wine">{formatPrice(dish.price)}</span>
                </div>
                <p className="mt-1 text-sm text-ink-soft">{dish.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <div className="overflow-hidden">
            <Picture
              name="interior"
              width={1200}
              height={900}
              className="block aspect-4/5 w-full"
              imgClassName="h-full w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="eyebrow text-olive">The second room</p>
            <h2 className="mt-4 font-display text-4xl italic leading-tight sm:text-5xl">
              Taller windows. The same fire.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-soft">
              Carroll Gardens taught us how to cook for a neighborhood. Williamsburg asked for a
              longer table, a quieter bar, and a kitchen that still rolls pasta in the morning.
            </p>
            <blockquote className="mt-8 border-l-2 border-brass pl-5 font-display text-2xl italic text-ink">
              {restaurant.chef.quote}
            </blockquote>
            <p className="mt-3 text-sm text-ink-soft">— {restaurant.chef.name}, {restaurant.chef.title}</p>
            <Link
              to="/about"
              className="mt-8 inline-flex min-h-11 items-center text-sm tracking-wide underline-offset-4 hover:underline"
            >
              Read the story
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-4xl italic">The room, the plate</h2>
          <Link to="/gallery" className="text-sm tracking-wide underline-offset-4 hover:underline">
            Gallery
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2">
          {[
            { name: 'bar', className: 'md:col-span-2 md:row-span-2 aspect-square md:aspect-auto' },
            { name: 'pasta', className: 'aspect-square' },
            { name: 'wine', className: 'aspect-square' },
            { name: 'negroni', className: 'aspect-square' },
            { name: 'table', className: 'aspect-square' },
          ].map((item) => (
            <Link key={item.name} to="/gallery" className={`gallery-tile overflow-hidden ${item.className}`} aria-label="Open gallery">
              <Picture
                name={item.name}
                className="block h-full w-full"
                imgClassName="h-full w-full object-cover"
                width={800}
                height={800}
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-wine px-4 py-20 text-center text-cream">
        <p className="eyebrow text-brass">A table for tonight</p>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl italic sm:text-6xl">
          Come hungry. Leave slowly.
        </h2>
        <Link
          to="/reserve"
          className="mt-8 inline-flex min-h-12 items-center bg-cream px-8 text-[0.78rem] font-semibold tracking-[0.16em] text-wine uppercase hover:bg-paper"
        >
          Reserve a table
        </Link>
      </section>
    </>
  )
}
