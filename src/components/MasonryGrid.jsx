import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Picture from './Image.jsx'

/** Height-to-width ratios, cycled so neighbouring tiles rarely match. */
const RATIOS = [1.33, 1.25, 1.5, 0.8, 1, 1.66, 0.75]

const ROW_UNIT = 1
const GAP = 12

function Tile({ item }) {
  const photo = item.photo || item.name
  return (
    <span className="group relative block h-full w-full overflow-hidden">
      <Picture
        name={photo}
        width={900}
        height={1200}
        className="block h-full w-full"
        imgClassName="gallery-tile-img h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        sizes="(max-width: 768px) 50vw, 33vw"
      />
      {item.caption ? (
        <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(22,21,19,0.78)_0%,rgba(22,21,19,0.18)_38%,transparent_58%)]">
          <span className="absolute inset-x-0 bottom-0 px-4 pb-3.5 font-display text-lg font-light italic text-cream sm:px-5 sm:text-xl">
            {item.caption}
          </span>
        </span>
      ) : null}
    </span>
  )
}

export default function MasonryGrid({ items, onSelect, to, className = '' }) {
  const gridRef = useRef(null)
  const [columns, setColumns] = useState(3)
  const [columnWidth, setColumnWidth] = useState(0)

  useEffect(() => {
    const el = gridRef.current
    if (!el) return

    const measure = () => {
      const cols = window.matchMedia('(min-width: 768px)').matches ? 3 : 2
      const total = el.clientWidth
      setColumns(cols)
      setColumnWidth((total - (cols - 1) * GAP) / cols)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <ul
      ref={gridRef}
      className={`masonry-grid m-0 grid list-none p-0 ${className}`}
      style={{
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gridAutoRows: `${ROW_UNIT}px`,
        columnGap: `${GAP}px`,
        rowGap: 0,
      }}
    >
      {items.map((item, i) => {
        const photo = item.photo || item.name
        const ratio = RATIOS[i % RATIOS.length]
        // Row spans keep the staggered look while leaving DOM order equal to
        // reading order, which column-packed masonry cannot do.
        const span = columnWidth ? Math.round(columnWidth * ratio) + GAP : 1
        return (
          <li
            key={`${photo}-${i}`}
            className="min-w-0 pb-3"
            style={{ gridRowEnd: `span ${span}` }}
          >
            {onSelect ? (
              <button
                type="button"
                className="block h-full w-full text-left"
                data-gallery-origin={photo}
                aria-label={`Open ${item.caption || photo} full size`}
                onClick={(event) => onSelect(item, event.currentTarget)}
              >
                <Tile item={item} />
              </button>
            ) : (
              <Link
                to={to || '/gallery'}
                className="block h-full w-full"
                aria-label={item.caption || 'Open gallery'}
              >
                <Tile item={item} />
              </Link>
            )}
          </li>
        )
      })}
    </ul>
  )
}
