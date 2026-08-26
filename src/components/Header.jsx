import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { restaurant } from '../data/restaurant.js'

const LINKS = [
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'Story' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const overHero = pathname === '/' && !scrolled && !open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const text = overHero ? 'text-cream' : 'text-ink'
  const bar = overHero
    ? 'bg-transparent'
    : 'bg-cream/90 shadow-[0_1px_0_rgba(28,20,16,0.08)] backdrop-blur-md'

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${bar}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:px-6">
        <Link to="/" className={`font-display text-2xl italic tracking-tight ${text}`}>
          Bella Vista
        </Link>

        <nav className={`hidden items-center gap-8 text-[0.8rem] font-medium tracking-[0.18em] uppercase md:flex ${text}`}>
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `transition-opacity hover:opacity-70 ${isActive ? 'opacity-100' : 'opacity-80'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/reserve"
            className="inline-flex min-h-11 items-center bg-wine px-4 text-[0.75rem] font-semibold tracking-[0.16em] text-cream uppercase transition-colors hover:bg-wine-deep"
          >
            Reserve
          </Link>
          <button
            type="button"
            className={`inline-flex min-h-11 min-w-11 items-center justify-center md:hidden ${text}`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span aria-hidden="true" className="text-lg leading-none">
              {open ? '×' : '☰'}
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-ink/10 bg-cream px-4 py-5 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className="block min-h-11 py-2 font-display text-2xl italic text-ink"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-2 text-sm text-ink-soft">{restaurant.address.neighborhood}</li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
