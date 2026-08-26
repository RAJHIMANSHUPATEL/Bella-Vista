const TAGS = {
  vegan: { label: 'Vegan' },
  veg: { label: 'Vegetarian' },
  gf: { label: 'Gluten-free' },
}

export default function DietaryIcons({ tags = [], compact = false }) {
  if (!tags.length) return null
  return (
    <ul
      className={
        compact
          ? 'ml-1.5 inline-flex flex-wrap gap-x-2'
          : 'mt-2 flex flex-wrap gap-x-3 gap-y-1'
      }
    >
      {tags.map((tag) => {
        const meta = TAGS[tag]
        if (!meta) return null
        return (
          <li key={tag} className="text-[0.58rem] tracking-[0.14em] text-ink-soft uppercase">
            {meta.label}
          </li>
        )
      })}
    </ul>
  )
}
