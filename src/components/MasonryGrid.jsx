import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Picture from './Image.jsx'

const SHAPES = [
  { ratio: 'aspect-[3/4]', weight: 1.33 },
  { ratio: 'aspect-[4/5]', weight: 1.25 },
  { ratio: 'aspect-[2/3]', weight: 1.5 },
  { ratio: 'aspect-[5/4]', weight: 0.8 },
  { ratio: 'aspect-square', weight: 1 },
  { ratio: 'aspect-[3/5]', weight: 1.66 },
  { ratio: 'aspect-[4/3]', weight: 0.75 },
]

function columnCount() {
  if (typeof window === 'undefined') return 3
  return window.matchMedia('(min-width: 768px)').matches ? 3 : 2
}

function pack(items, columns) {
  const cols = Array.from({ length: columns }, () => [])
  const heights = Array(columns).fill(0)
  items.forEach((item, i) => {
    let col = 0
    for (let c = 1; c < columns; c += 1) {
      if (heights[c] < heights[col]) col = c
    }
    const shape = SHAPES[i % SHAPES.length]
    cols[col].push({ item, i, ratio: shape.ratio })
    heights[col] += shape.weight
  })
  return cols
}

function Tile({ item, ratio }) {
  const photo = item.photo || item.name
  return (
    <span className={`group relative block w-full overflow-hidden rounded-none ${ratio}`}>
      <Picture
        name={photo}
        width={900}
        height={1200}
        className="block h-full w-full"
        imgClassName="gallery-tile-img h-full w-full rounded-none object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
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
  const [columns, setColumns] = useState(columnCount)
  const cols = useMemo(() => pack(items, columns), [items, columns])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const apply = () => setColumns(mq.matches ? 3 : 2)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  return (
    <div
      className={`masonry-grid ${className}`}
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gap: columns === 3 ? '0.75rem' : '0.6rem',
      }}
    >
      {cols.map((col, ci) => (
        <ul key={ci} className="m-0 flex min-w-0 list-none flex-col gap-2.5 p-0" style={{ gap: columns === 3 ? '0.75rem' : '0.6rem' }}>
          {col.map(({ item, i, ratio }) => {
            const photo = item.photo || item.name
            return (
              <li key={`${photo}-${i}`}>
                {onSelect ? (
                  <button
                    type="button"
                    className="block w-full text-left"
                    data-gallery-origin={photo}
                    aria-label={item.caption || photo}
                    onClick={(event) => onSelect(item, event.currentTarget)}
                  >
                    <Tile item={item} ratio={ratio} />
                  </button>
                ) : (
                  <Link to={to || '/gallery'} className="block w-full" aria-label={item.caption || 'Open gallery'}>
                    <Tile item={item} ratio={ratio} />
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      ))}
    </div>
  )
}
