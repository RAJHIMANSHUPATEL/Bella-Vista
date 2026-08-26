import { PHOTOS } from '../data/photos.js'

function src(id, width) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`
}

export default function Picture({
  name,
  alt,
  eager = false,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  width,
  height,
  sizes = '(max-width: 768px) 100vw, 1200px',
}) {
  const photo = PHOTOS[name]
  const id = photo?.id
  const label = alt ?? photo?.alt ?? ''
  if (!id) return null

  return (
    <picture className={className}>
      <img
        src={src(id, eager ? 1600 : 800)}
        srcSet={`${src(id, 800)} 800w, ${src(id, 1600)} 1600w`}
        sizes={sizes}
        alt={label}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
        className={imgClassName}
      />
    </picture>
  )
}
