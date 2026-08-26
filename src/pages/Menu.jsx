import { useEffect, useState } from 'react'
import { CATEGORIES, menu, formatPrice } from '../data/menu.js'
import DietaryIcons from '../components/DietaryIcons.jsx'
import Picture from '../components/Image.jsx'
import JsonLd, { usePageTitle } from '../components/Seo.jsx'

function Item({ item, expanded, onToggle }) {
  return (
    <article
      className="menu-row cursor-pointer border-b border-ink/10 py-5 md:cursor-default"
      onClick={onToggle}
    >
      <div className="flex items-start gap-4">
        {item.photo ? (
          <div className="thumb hidden h-16 w-16 shrink-0 overflow-hidden sm:block">
            <Picture
              name={item.photo}
              width={128}
              height={128}
              className="block h-full w-full"
              imgClassName="h-full w-full object-cover"
              sizes="64px"
            />
          </div>
        ) : null}
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline">
            <h3 className="font-display text-xl italic sm:text-2xl">
              {item.name}
              {item.chef ? (
                <span className="ml-2 align-middle text-[0.65rem] font-sans font-medium tracking-[0.14em] text-wine uppercase not-italic">
                  Chef’s pick
                </span>
              ) : null}
              {item.spicy ? (
                <span className="ml-2 align-middle text-[0.65rem] font-sans tracking-[0.14em] text-wine uppercase not-italic">
                  Spicy
                </span>
              ) : null}
            </h3>
            <span className="menu-dots" aria-hidden="true" />
            <span className="shrink-0 font-medium text-wine">{formatPrice(item.price)}</span>
          </div>
          <p className={`mt-1 text-sm leading-relaxed text-ink-soft ${expanded ? '' : 'line-clamp-2 md:line-clamp-none'}`}>
            {item.description}
          </p>
          <DietaryIcons tags={item.tags} />
        </div>
      </div>
    </article>
  )
}

function Section({ id, title, items, openId, setOpenId }) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="font-display text-4xl italic text-wine">{title}</h2>
      <div className="mt-2">
        {items.map((item) => (
          <Item
            key={item.name}
            item={item}
            expanded={openId === `${id}-${item.name}`}
            onToggle={() =>
              setOpenId((cur) => (cur === `${id}-${item.name}` ? null : `${id}-${item.name}`))
            }
          />
        ))}
      </div>
    </section>
  )
}

export default function Menu() {
  usePageTitle('Menu — Bella Vista')
  const [active, setActive] = useState('starters')
  const [openId, setOpenId] = useState(null)

  useEffect(() => {
    const sections = CATEGORIES.map((c) => document.getElementById(c.id)).filter(Boolean)
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (vis?.target?.id) setActive(vis.target.id)
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.4] },
    )
    sections.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <div className="bg-cream pt-24 pb-24">
      <JsonLd />
      <header className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="eyebrow text-wine">The card</p>
        <h1 className="mt-3 font-display text-5xl italic sm:text-6xl">Menu</h1>
        <p className="mt-4 text-ink-soft">Printed nightly. Pasta rolled in the morning.</p>
      </header>

      <div className="sticky top-16 z-20 mt-10 border-y border-ink/10 bg-cream/95 backdrop-blur-md sm:top-[4.5rem]">
        <nav aria-label="Menu categories" className="mx-auto flex max-w-3xl gap-2 overflow-x-auto px-4 py-3">
          {CATEGORIES.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className={`inline-flex min-h-11 shrink-0 items-center px-3 text-[0.72rem] tracking-[0.16em] uppercase ${
                active === c.id ? 'bg-wine text-cream' : 'border border-ink/15 text-ink hover:border-wine'
              }`}
            >
              {c.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-16 px-4 sm:px-6">
        <Section id="starters" title="Starters" items={menu.starters} openId={openId} setOpenId={setOpenId} />
        <Section id="pasta" title="Pasta" items={menu.pasta} openId={openId} setOpenId={setOpenId} />
        <Section id="mains" title="Mains" items={menu.mains} openId={openId} setOpenId={setOpenId} />
        <Section id="desserts" title="Desserts" items={menu.desserts} openId={openId} setOpenId={setOpenId} />
        <section id="drinks" className="scroll-mt-28">
          <h2 className="font-display text-4xl italic text-wine">Drinks</h2>
          <h3 className="mt-8 font-display text-2xl italic">Wine</h3>
          {menu.drinks.wine.map((item) => (
            <Item key={item.name} item={item} expanded openId={openId} onToggle={() => {}} />
          ))}
          <h3 className="mt-10 font-display text-2xl italic">Cocktails</h3>
          {menu.drinks.cocktails.map((item) => (
            <Item key={item.name} item={item} expanded openId={openId} onToggle={() => {}} />
          ))}
          <h3 className="mt-10 font-display text-2xl italic">Non-alcoholic</h3>
          {menu.drinks.nonAlc.map((item) => (
            <Item key={item.name} item={item} expanded openId={openId} onToggle={() => {}} />
          ))}
        </section>
      </div>
    </div>
  )
}
