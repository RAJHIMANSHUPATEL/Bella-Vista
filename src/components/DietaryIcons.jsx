const TAGS = {
  vegan: { label: 'Vegan', icon: 'V' },
  veg: { label: 'Vegetarian', icon: 'VG' },
  gf: { label: 'Gluten-free', icon: 'GF' },
}

export default function DietaryIcons({ tags = [] }) {
  if (!tags.length) return null
  return (
    <ul className="mt-2 flex flex-wrap gap-1.5">
      {tags.map((tag) => {
        const meta = TAGS[tag]
        if (!meta) return null
        return (
          <li
            key={tag}
            className="inline-flex items-center gap-1 rounded-full border border-ink/15 bg-cream/80 px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-wider text-ink-soft"
          >
            <span aria-hidden="true" className="font-semibold text-olive">
              {meta.icon}
            </span>
            {meta.label}
          </li>
        )
      })}
    </ul>
  )
}
