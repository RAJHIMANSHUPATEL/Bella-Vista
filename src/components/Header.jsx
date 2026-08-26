import { useState, useEffect, useRef } from 'react'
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
  const toggleRef = useRef(null)
  const overHero = pathname === '/' && !scrolled && !open

  useEffect(() => {
    const onScroll = () => {
      setScrolled((prev) => {
        const next = window.scrollY > 40
        return prev === next ? prev : next
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const text = overHero ? 'text-cream' : 'text-ink'
  const bar = overHero ? 'bg-transparent' : 'border-b border-ink/10 bg-cream/80 backdrop-blur-md'

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-[background,border-color] duration-500 ${bar}`}>
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-8">
        <Link to="/" className={`font-display text-[1.65rem] tracking-[0.08em] ${text}`}>
          Bella Vista
        </Link>

        <nav
          aria-label="Primary"
          className={`hidden items-center gap-10 text-[0.68rem] font-medium tracking-[0.28em] uppercase md:flex ${text}`}
        >
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-300 ${
                  isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/reserve" className={`btn-line ${overHero ? 'text-cream' : 'text-ink'}`}>
            Reserve
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className={`inline-flex min-h-11 min-w-11 items-center justify-center md:hidden ${text}`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            >
              {open ? (
                <>
                  <line x1="5" y1="5" x2="17" y2="17" />
                  <line x1="17" y1="5" x2="5" y2="17" />
                </>
              ) : (
                <>
                  <line x1="3" y1="7" x2="19" y2="7" />
                  <line x1="3" y1="15" x2="19" y2="15" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Primary"
          className="border-t border-ink/10 bg-cream px-5 py-8 md:hidden"
        >
          <ul className="flex flex-col gap-2">
            {LINKS.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className="block min-h-11 py-2 font-display text-4xl italic text-ink">
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li className="pt-4">
              <a
                href={restaurant.phoneHref}
                className="text-xs tracking-[0.22em] text-ink-soft uppercase hover:text-ink"
              >
                {restaurant.phone}
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
