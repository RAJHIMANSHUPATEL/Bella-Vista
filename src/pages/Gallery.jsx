import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { GALLERY, PHOTOS } from '../data/photos.js'
import Picture from '../components/Image.jsx'
import MasonryGrid from '../components/MasonryGrid.jsx'
import { usePageTitle } from '../components/Seo.jsx'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'food', label: 'Food' },
  { id: 'room', label: 'Room' },
]

const HERO = 'gallery-hero'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function canViewTransition() {
  return typeof document.startViewTransition === 'function' && !prefersReducedMotion()
}

export default function Gallery() {
  usePageTitle('Gallery — Bella Vista')
  const [filter, setFilter] = useState('all')
  const [active, setActive] = useState(null)
  const dialogRef = useRef(null)
  const originRef = useRef(null)
  const closingRef = useRef(false)

  const items = GALLERY.filter((g) => (filter === 'all' ? true : g.kind === filter))
  const photo = active ? PHOTOS[active.photo] : null

  function thumbFrom(origin) {
    return origin?.querySelector('.gallery-tile-img') ?? origin?.querySelector('img')
  }

  function openLightbox(item, origin) {
    const dialog = dialogRef.current
    if (!dialog) return
    originRef.current = origin
    const thumb = thumbFrom(origin)

    const apply = () => {
      if (thumb) thumb.style.viewTransitionName = ''
      flushSync(() => setActive(item))
      if (!dialog.open) dialog.showModal()
      const hero = dialog.querySelector('.lightbox-img')
      if (hero) hero.style.viewTransitionName = HERO
    }

    if (!canViewTransition()) {
      apply()
      dialog.querySelector('.lightbox-close')?.focus()
      return
    }

    if (thumb) {
      thumb.style.transform = 'none'
      thumb.style.viewTransitionName = HERO
    }

    try {
      const transition = document.startViewTransition(apply)
      transition.finished.finally(() => {
        if (thumb) thumb.style.viewTransitionName = ''
        dialog.querySelector('.lightbox-close')?.focus()
      })
    } catch {
      apply()
      if (thumb) thumb.style.viewTransitionName = ''
      dialog.querySelector('.lightbox-close')?.focus()
    }
  }

  function closeLightbox() {
    const dialog = dialogRef.current
    if (!dialog?.open || closingRef.current) return
    const origin = originRef.current
    const thumb = thumbFrom(origin)

    const apply = () => {
      const hero = dialog.querySelector('.lightbox-img')
      if (hero) hero.style.viewTransitionName = ''
      flushSync(() => setActive(null))
      if (thumb) thumb.style.viewTransitionName = HERO
      if (dialog.open) dialog.close()
    }

    if (!canViewTransition()) {
      apply()
      origin?.focus()
      originRef.current = null
      return
    }

    closingRef.current = true
    try {
      const transition = document.startViewTransition(apply)
      transition.finished.finally(() => {
        if (thumb) thumb.style.viewTransitionName = ''
        origin?.focus()
        originRef.current = null
        closingRef.current = false
      })
    } catch {
      apply()
      if (thumb) thumb.style.viewTransitionName = ''
      origin?.focus()
      originRef.current = null
      closingRef.current = false
    }
  }

  useEffect(() => {
    const el = dialogRef.current
    if (!el) return

    const onCancel = (event) => {
      event.preventDefault()
      closeLightbox()
    }
    const onClick = (event) => {
      if (event.target !== el) return
      closeLightbox()
    }
    el.addEventListener('cancel', onCancel)
    el.addEventListener('click', onClick)
    return () => {
      el.removeEventListener('cancel', onCancel)
      el.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <div className="bg-cream pt-24 pb-20 text-ink">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <header className="text-center">
          <p className="eyebrow text-olive">Looking</p>
          <h1 className="mt-4 font-display text-6xl font-light italic">Gallery</h1>
          <div role="group" aria-label="Filter photographs" className="mt-10 flex justify-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`min-h-11 px-5 text-[0.66rem] tracking-[0.26em] uppercase ${
                  filter === f.id ? 'bg-ink text-cream' : 'border border-ink/20 text-ink-soft hover:border-ink'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <p role="status" className="mt-4 text-ink-muted">
            {items.length} {items.length === 1 ? 'photograph' : 'photographs'}
          </p>
        </header>

        <MasonryGrid className="mt-10" items={items} onSelect={openLightbox} />
      </div>

      <dialog ref={dialogRef} className="lightbox" aria-labelledby="lightbox-title">
        <div className="lightbox-stage">
          {photo ? (
            <Picture
              name={active.photo}
              eager
              width={1600}
              height={1200}
              className="lightbox-picture"
              imgClassName="lightbox-img"
              sizes="92vw"
            />
          ) : null}
          <p id="lightbox-title" className="lightbox-caption">
            {active?.caption}
          </p>
          <button type="button" className="lightbox-close" aria-label="Close" onClick={closeLightbox}>
            ×
          </button>
        </div>
      </dialog>
    </div>
  )
}
