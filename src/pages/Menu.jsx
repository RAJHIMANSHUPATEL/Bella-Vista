import { Link, useSearchParams } from 'react-router-dom'
import { CATEGORIES, menu, formatPrice } from '../data/menu.js'
import { lastSeating, todayStripLabel } from '../data/hours.js'
import DietaryIcons from '../components/DietaryIcons.jsx'
import JsonLd, { usePageTitle } from '../components/Seo.jsx'

const BLURBS = {
  starters: 'From the market this morning.',
  pasta: 'Rolled before noon.',
  mains: 'Through the oak oven.',
  desserts: 'After the last Amaro.',
  drinks: 'By the glass, and then another.',
}

function split(items) {
  const mid = Math.ceil(items.length / 2)
  return [items.slice(0, mid), items.slice(mid)]
}

function Item({ item }) {
  return (
    <article className="menu-row border-b border-ink/10 py-4">
      <div className="flex items-baseline gap-3">
        <h3 className="font-display text-[1.35rem] leading-tight font-light italic">
          {item.name}
          {item.chef ? (
            <span className="ml-2 align-middle text-[0.58rem] font-sans font-medium tracking-[0.16em] text-olive uppercase not-italic">
              Chef’s pick
            </span>
          ) : null}
          {item.spicy ? (
            <span className="ml-2 align-middle text-[0.58rem] font-sans tracking-[0.14em] text-wine uppercase not-italic">
              Spicy
            </span>
          ) : null}
        </h3>
        <span className="menu-dots" aria-hidden="true" />
        <span className="shrink-0 text-sm tracking-[0.16em] text-ink-soft">{formatPrice(item.price)}</span>
      </div>
      <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft">{item.description}</p>
      <DietaryIcons tags={item.tags} />
    </article>
  )
}

function Panel({ label, items }) {
  return (
    <section className="menu-panel">
      {label ? <p className="eyebrow mb-3 text-olive">{label}</p> : null}
      {items.map((item) => (
        <Item key={item.name} item={item} />
      ))}
    </section>
  )
}

function CardBody({ active }) {
  if (active === 'drinks') {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Panel label="Wine" items={menu.drinks.wine} />
        <Panel label="Cocktails" items={menu.drinks.cocktails} />
        <div className="md:col-span-2 lg:col-span-1">
          <Panel label="Non-alcoholic" items={menu.drinks.nonAlc} />
        </div>
      </div>
    )
  }

  const [left, right] = split(menu[active])
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Panel items={left} />
      <Panel items={right} />
    </div>
  )
}

const DEFAULT_CATEGORY = 'starters'

export default function Menu() {
  usePageTitle('Menu — Bella Vista')
  // The query string is the source of truth so /menu?c=drinks is linkable and
  // the back button steps through categories correctly.
  const [params, setParams] = useSearchParams()
  const requested = params.get('c')
  const active = CATEGORIES.some((c) => c.id === requested) ? requested : DEFAULT_CATEGORY
  const current = CATEGORIES.find((c) => c.id === active)

  function show(id) {
    if (id === active) return
    setParams(id === DEFAULT_CATEGORY ? {} : { c: id }, { replace: true })
  }

  function onTabKey(event, i) {
    const last = CATEGORIES.length - 1
    let next = i
    if (event.key === 'ArrowRight') next = i === last ? 0 : i + 1
    else if (event.key === 'ArrowLeft') next = i === 0 ? last : i - 1
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = last
    else return
    event.preventDefault()
    show(CATEGORIES[next].id)
    queueMicrotask(() => document.getElementById(`menu-tab-${CATEGORIES[next].id}`)?.focus())
  }

  return (
    <div className="menu-page pt-[4.25rem] sm:pt-20">
      <JsonLd />

      <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-14">
        <p className="eyebrow text-olive">Printed this afternoon</p>
        <h1 className="mt-3 font-display text-5xl leading-none font-light italic sm:text-6xl">
          The carte
        </h1>
      </div>

      <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8 sm:py-8">
        <div role="tablist" aria-label="Menu categories" className="menu-tabs">
          {CATEGORIES.map((c, i) => {
            const selected = c.id === active
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                id={`menu-tab-${c.id}`}
                aria-selected={selected}
                aria-controls="menu-panel"
                tabIndex={selected ? 0 : -1}
                className="menu-tab"
                onClick={() => show(c.id)}
                onKeyDown={(event) => onTabKey(event, i)}
              >
                {c.label}
              </button>
            )
          })}
        </div>

        <div id="menu-panel" role="tabpanel" aria-labelledby={`menu-tab-${active}`} className="pt-7 pb-10">
          <h2 className="font-display text-3xl font-light italic sm:text-4xl">{current.label}</h2>
          <p className="mt-1 text-ink-soft">{BLURBS[active]}</p>
          <div className="mt-6">
            <CardBody active={active} />
          </div>
        </div>
      </div>

      <aside className="menu-closer bg-olive text-cream">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="eyebrow text-cream">Hungry yet</p>
            <p className="mt-3 font-display text-3xl font-light italic sm:text-4xl">
              The card changes. The fire doesn’t.
            </p>
            <p className="mt-2 text-cream/80">
              {todayStripLabel()} · Last seating {lastSeating()}
            </p>
          </div>
          <Link to="/reserve" className="btn-line shrink-0 text-cream">
            Reserve a table
          </Link>
        </div>
      </aside>
    </div>
  )
}
