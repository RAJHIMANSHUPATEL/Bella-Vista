import { useEffect } from 'react'
import { restaurant } from '../data/restaurant.js'
import { hours } from '../data/hours.js'

const DAY_MAP = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

function openingHours() {
  return hours.flatMap((h) => {
    if (h.closed) return []
    const spec = []
    if (h.lunch) spec.push(`${DAY_MAP[h.day]} ${h.lunch[0]}-${h.lunch[1]}`)
    if (h.dinner) spec.push(`${DAY_MAP[h.day]} ${h.dinner[0]}-${h.dinner[1]}`)
    return spec
  })
}

export default function JsonLd() {
  useEffect(() => {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      name: restaurant.name,
      servesCuisine: 'Italian',
      priceRange: '$$$',
      telephone: restaurant.phone,
      email: restaurant.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: restaurant.address.street,
        addressLocality: restaurant.address.city,
        addressRegion: restaurant.address.state,
        postalCode: restaurant.address.zip,
      },
      openingHours: openingHours(),
      acceptsReservations: true,
    }
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.id = 'bv-jsonld'
    el.textContent = JSON.stringify(data)
    document.getElementById('bv-jsonld')?.remove()
    document.head.appendChild(el)
    return () => el.remove()
  }, [])
  return null
}

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title
  }, [title])
}
