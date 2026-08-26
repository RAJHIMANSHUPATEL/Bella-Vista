import { useEffect, useRef, useState } from 'react'
import { GALLERY, PHOTOS } from '../data/photos.js'
import Picture from '../components/Image.jsx'
import { usePageTitle } from '../components/Seo.jsx'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'food', label: 'Food' },
  { id: 'room', label: 'Room' },
]

export default function Gallery() {
  usePageTitle('Gallery — Bella Vista')
  const [filter, setFilter] = useState('all')
  const [active, setActive] = useState(null)
  const dialogRef = useRef(null)

  const items = GALLERY.filter((g) => (filter === 'all' ? true : g.kind === filter))
  const photo = active ? PHOTOS[active.photo] : null

  useEffect(() => {
    const el = dialogRef.current
    if (!el) return
    if (active) el.showModal()
    else if (el.open) el.close()
  }, [active])

  useEffect(() => {
    const el = dialogRef.current
    if (!el) return
    const onClose = () => setActive(null)
    el.addEventListener('close', onClose)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const onClick = (event) => {
        if (event.target !== el) return
        const rect = el.getBoundingClientRect()
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width
        if (!inside) el.close()
      }
      el.addEventListener('click', onClick)
      return () => {
        el.removeEventListener('close', onClose)
        el.removeEventListener('click', onClick)
      }
    }
    return () => el.removeEventListener('close', onClose)
  }, [])

  return (
    <div className="bg-ink pt-24 pb-20 text-cream">
      <header className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="eyebrow text-brass">Looking</p>
        <h1 className="mt-3 font-display text-5xl italic">Gallery</h1>
        <div className="mt-8 flex gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`min-h-11 px-4 text-[0.72rem] tracking-[0.16em] uppercase ${
                filter === f.id ? 'bg-cream text-ink' : 'border border-cream/30'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </header>

      <ul className="mx-auto mt-10 grid max-w-6xl grid-cols-2 gap-2 px-4 sm:grid-cols-3 sm:gap-3 sm:px-6 lg:grid-cols-4">
        {items.map((item) => (
          <li key={`${item.photo}-${item.caption}`}>
            <button
              type="button"
              className="gallery-tile block w-full overflow-hidden"
              aria-label={item.caption}
              onClick={() => setActive(item)}
            >
              <Picture
                name={item.photo}
                width={800}
                height={1000}
                className="block aspect-3/4 w-full"
                imgClassName="h-full w-full object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        closedby="any"
        aria-labelledby="lightbox-title"
      >
        <form method="dialog" className="relative">
          <p id="lightbox-title" className="sr-only">
            {active?.caption}
          </p>
          {photo ? (
            <Picture
              name={active.photo}
              width={1600}
              height={1200}
              className="block"
              imgClassName="max-h-[82vh] w-auto max-w-[92vw] object-contain"
              sizes="92vw"
            />
          ) : null}
          <p className="mt-3 text-center font-display text-xl italic">{active?.caption}</p>
          <button
            type="submit"
            className="absolute top-3 right-3 min-h-11 min-w-11 bg-ink/70 text-cream"
            aria-label="Close"
          >
            ×
          </button>
        </form>
      </dialog>
    </div>
  )
}
